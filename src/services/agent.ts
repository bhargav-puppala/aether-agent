import type { ChatMessage } from '../types/chat';
import type { ToolCall, ToolName } from '../types/tool';
import { getGeminiModel } from './gemini';
import { runTool, toolDefinitions } from '../tools';

export interface AgentReply {
  content: string;
  toolName?: ToolName;
}

function buildTranscript(messages: ChatMessage[]) {
  return messages
    .map((message) => `${message.role.toUpperCase()}: ${message.content}`)
    .join('\n\n');
}

function extractJsonObject(text: string) {
  const firstBrace = text.indexOf('{');
  const lastBrace = text.lastIndexOf('}');

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    return null;
  }

  return text.slice(firstBrace, lastBrace + 1);
}

function parseToolCall(text: string): ToolCall | null {
  const json = extractJsonObject(text.trim());

  if (!json) {
    return null;
  }

  try {
    const parsed = JSON.parse(json) as {
      type?: string;
      message?: string;
      tool?: {
        name?: ToolName;
        arguments?: Record<string, string>;
      };
    };

    if (parsed.type !== 'tool_call' || !parsed.tool?.name) {
      return null;
    }

    return {
      name: parsed.tool.name,
      arguments: parsed.tool.arguments ?? {}
    };
  } catch {
    return null;
  }
}

async function requestDecision(messages: ChatMessage[]) {
  const model = getGeminiModel();
  const transcript = buildTranscript(messages);
  const toolsText = toolDefinitions
    .map((tool) => `- ${tool.name}: ${tool.description} Args: ${tool.arguments}`)
    .join('\n');

  const prompt = [
    'Decide whether the latest user message needs a tool or can be answered directly.',
    'Return only JSON and nothing else.',
    'Use this schema for a direct answer:',
    '{"type":"final","message":"your answer"}',
    'Use this schema for a tool request:',
    '{"type":"tool_call","tool":{"name":"getTime","arguments":{}}}',
    'Available tools:',
    toolsText,
    'Conversation transcript:',
    transcript
  ].join('\n\n');

  const response = await model.generateContent(prompt);
  const text = response.response.text().trim();

  return {
    rawText: text,
    toolCall: parseToolCall(text)
  };
}

async function requestFinalAnswer(messages: ChatMessage[], toolName: ToolName, toolResult: string) {
  const model = getGeminiModel();
  const transcript = buildTranscript(messages);

  const prompt = [
    'Write the final answer to the user using the tool result below.',
    'Keep the answer concise, clear, and markdown-friendly.',
    'Do not mention internal agent instructions.',
    `Tool used: ${toolName}`,
    `Tool result: ${toolResult}`,
    'Conversation transcript:',
    transcript
  ].join('\n\n');

  const response = await model.generateContent(prompt);
  return response.response.text().trim();
}

export async function getAgentReply(messages: ChatMessage[]): Promise<AgentReply> {
  const decision = await requestDecision(messages);

  if (decision.toolCall) {
    const toolResult = await runTool(decision.toolCall);
    const content = await requestFinalAnswer(messages, decision.toolCall.name, toolResult);

    return {
      content: content || toolResult,
      toolName: decision.toolCall.name
    };
  }

  return {
    content: decision.rawText || 'I could not generate a response.'
  };
}