import { useEffect, useRef, useState } from 'react';
import type { ChatMessage } from '../types/chat';
import { getAgentReply } from '../services/agent';

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const initialMessages: ChatMessage[] = [
  {
    id: createId('welcome'),
    role: 'assistant',
    content: 'Aether is ready. Ask me for the time, a Wikipedia summary, or a calculation.',
    createdAt: Date.now()
  }
];

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isSending, setIsSending] = useState(false);
  const messagesRef = useRef(messages);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();

    if (!trimmed || isSending) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createId('user'),
      role: 'user',
      content: trimmed,
      createdAt: Date.now()
    };

    const assistantPlaceholderId = createId('assistant');
    const placeholder: ChatMessage = {
      id: assistantPlaceholderId,
      role: 'assistant',
      content: '',
      createdAt: Date.now(),
      isPending: true
    };

    const conversation = [...messagesRef.current, userMessage];

    setMessages((current) => [...current, userMessage, placeholder]);
    setIsSending(true);

    try {
      const reply = await getAgentReply(conversation);

      setMessages((current) =>
        current.map((message) =>
          message.id === assistantPlaceholderId
            ? {
                id: assistantPlaceholderId,
                role: 'assistant',
                content: reply.content,
                createdAt: Date.now(),
                toolName: reply.toolName
              }
            : message
        )
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong while contacting Gemini.';

      setMessages((current) =>
        current.map((item) =>
          item.id === assistantPlaceholderId
            ? {
                id: assistantPlaceholderId,
                role: 'assistant',
                content: message,
                createdAt: Date.now(),
                isError: true
              }
            : item
        )
      );
    } finally {
      setIsSending(false);
    }
  };

  return {
    messages,
    isSending,
    sendMessage,
    setMessages
  };
}