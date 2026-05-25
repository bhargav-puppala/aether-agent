import type { ToolName } from './tool';

export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
  isPending?: boolean;
  toolName?: ToolName;
  isError?: boolean;
}