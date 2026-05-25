import { forwardRef, KeyboardEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isSending: boolean;
}

export const ChatComposer = forwardRef<HTMLTextAreaElement, ChatComposerProps>(function ChatComposer(
  { value, onChange, onSubmit, isSending },
  ref
) {
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="glass-panel soft-shadow rounded-3xl border border-slate-700/60 p-3 transition">
      <div className="flex items-end gap-3">
        <textarea
          ref={ref}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="Ask Aether something..."
          className="max-h-40 min-h-[52px] flex-1 resize-none rounded-2xl border border-slate-700/70 bg-slate-950/45 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-teal-400/40 focus:ring-2 focus:ring-teal-400/10"
        />

        <button
          type="button"
          onClick={onSubmit}
          disabled={isSending || !value.trim()}
          className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-teal-400 text-slate-950 transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
        >
          <ArrowUpRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
});