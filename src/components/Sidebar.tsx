import { Clock3, Bot, Sparkles, Brain, Globe2, Calculator } from 'lucide-react';

interface SidebarProps {
  currentTime: string;
}

export function Sidebar({ currentTime }: SidebarProps) {
  const capabilities = [
    { icon: Clock3, label: 'Clock awareness' },
    { icon: Globe2, label: 'Wikipedia summaries' },
    { icon: Calculator, label: 'Safe calculations' },
    { icon: Brain, label: 'Gemini reasoning' }
  ];

  return (
    <aside className="glass-panel hidden w-[300px] shrink-0 flex-col justify-between border-r border-slate-700/50 p-6 lg:flex">
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl border border-teal-400/20 bg-teal-400/10 text-teal-300 shadow-glow">
            <Bot className="h-6 w-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-50">Aether</h1>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              A minimal AI agent workspace with local tools and Gemini-powered replies.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-700/60 bg-slate-950/40 p-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-teal-300" />
            Live clock
          </div>
          <p className="mt-3 font-mono text-sm text-slate-100">{currentTime}</p>
        </div>

        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Capabilities</p>
          <div className="space-y-2">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-slate-700/40 bg-slate-900/45 px-3 py-2 text-sm text-slate-300"
                >
                  <Icon className="h-4 w-4 text-teal-300" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-700/50 bg-slate-950/35 p-4 text-sm text-slate-400">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Local setup</p>
        <p className="mt-2 leading-6">
          Add your Gemini API key in <span className="font-mono text-slate-200">.env</span> and the
          app is ready to run.
        </p>
      </div>
    </aside>
  );
}