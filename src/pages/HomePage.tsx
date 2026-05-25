import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu, Sparkles } from 'lucide-react';
import { ChatMessage } from '../components/ChatMessage';
import { ChatComposer } from '../components/ChatComposer';
import { CommandChips } from '../components/CommandChips';
import { Sidebar } from '../components/Sidebar';
import { useAutoScroll } from '../hooks/useAutoScroll';
import { useChat } from '../hooks/useChat';

export function HomePage() {
  const { messages, isSending, sendMessage } = useChat();
  const [draft, setDraft] = useState('');
  const [now, setNow] = useState(() => new Date());
  const composerRef = useRef<HTMLTextAreaElement>(null);
  const bottomRef = useAutoScroll(messages);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 30_000);

    return () => window.clearInterval(interval);
  }, []);

  const currentTime = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short'
      }).format(now),
    [now]
  );

  const handleSubmit = async () => {
    if (!draft.trim()) {
      return;
    }

    const text = draft;
    setDraft('');
    await sendMessage(text);
  };

  const handleSearchPrefill = () => {
    setDraft('Search Wikipedia for ');
    window.requestAnimationFrame(() => {
      composerRef.current?.focus();
    });
  };

  return (
    <div className="min-h-screen overflow-hidden text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col lg:flex-row">
        <Sidebar currentTime={currentTime} />

        <main className="relative flex min-h-screen flex-1 flex-col px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
          <div className="glass-panel mb-4 flex items-center justify-between rounded-3xl border border-slate-700/50 px-4 py-3 lg:hidden">
            <div>
              <p className="text-sm font-semibold text-slate-50">Aether</p>
              <p className="text-xs text-slate-400">Gemini-powered assistant</p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1 text-xs text-teal-200">
              <Sparkles className="h-3.5 w-3.5" />
              Local tools
            </div>
          </div>

          <section className="glass-panel soft-shadow flex min-h-0 flex-1 flex-col overflow-hidden rounded-[2rem] border border-slate-700/60">
            <div className="flex items-center justify-between border-b border-slate-700/50 px-5 py-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-500">
                  <Menu className="h-3.5 w-3.5 text-teal-300 lg:hidden" />
                  Assistant workspace
                </div>
                <h2 className="mt-2 text-lg font-semibold text-slate-50">Chat with Aether</h2>
              </div>

              <div className="hidden items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 sm:flex">
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                Ready
              </div>
            </div>

            <div className="flex min-h-0 flex-1 flex-col">
              <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
                <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
                  {messages.map((message) => (
                    <div key={message.id} className="animate-fadeUp">
                      <ChatMessage message={message} />
                    </div>
                  ))}
                  <div ref={bottomRef} />
                </div>
              </div>

              <div className="border-t border-slate-700/50 px-4 py-4 sm:px-6">
                <div className="mx-auto flex w-full max-w-4xl flex-col gap-3">
                  <CommandChips
                    onTime={() => sendMessage('What time is it?')}
                    onSearch={handleSearchPrefill}
                    onCalculate={() => sendMessage('Calculate 25*18')}
                  />

                  <ChatComposer
                    ref={composerRef}
                    value={draft}
                    onChange={setDraft}
                    onSubmit={handleSubmit}
                    isSending={isSending}
                  />

                  <p className="text-center text-xs text-slate-500">
                    Gemini replies are generated locally in the browser using your API key.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}