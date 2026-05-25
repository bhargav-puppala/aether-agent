import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Bot, User } from 'lucide-react';
import type { ChatMessage as ChatMessageType } from '../types/chat';
import { LoadingIndicator } from './LoadingIndicator';

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10 text-teal-300">
          <Bot className="h-4 w-4" />
        </div>
      )}

      <div
        className={`max-w-[min(42rem,85%)] rounded-3xl border px-4 py-3 text-sm leading-7 shadow-lg transition-all duration-200 ${
          isUser
            ? 'border-teal-400/15 bg-teal-400/12 text-slate-50'
            : message.isError
              ? 'border-rose-400/20 bg-rose-500/10 text-rose-100'
              : 'border-slate-700/60 bg-slate-900/70 text-slate-200'
        } ${message.isPending ? 'opacity-90' : 'opacity-100'}`}
      >
        {message.isPending ? (
          <LoadingIndicator />
        ) : isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="message-markdown space-y-3">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => <h1 className="text-lg">{children}</h1>,
                h2: ({ children }) => <h2 className="text-base">{children}</h2>,
                h3: ({ children }) => <h3 className="text-sm">{children}</h3>,
                p: ({ children }) => <p className="whitespace-pre-wrap">{children}</p>,
                ul: ({ children }) => <ul className="list-disc">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal">{children}</ol>,
                li: ({ children }) => <li>{children}</li>,
                blockquote: ({ children }) => <blockquote>{children}</blockquote>,
                a: ({ children, href }) => (
                  <a href={href} target="_blank" rel="noreferrer">
                    {children}
                  </a>
                ),
                code: ({ children, className }) => {
                  const isInline = !className;

                  return isInline ? <code>{children}</code> : <code className={className}>{children}</code>;
                },
                pre: ({ children }) => <pre>{children}</pre>
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {isUser && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 text-slate-300">
          <User className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}