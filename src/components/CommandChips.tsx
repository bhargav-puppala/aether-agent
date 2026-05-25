import { Clock3, Search, Calculator } from 'lucide-react';

interface CommandChipsProps {
  onTime: () => void;
  onSearch: () => void;
  onCalculate: () => void;
}

export function CommandChips({ onTime, onSearch, onCalculate }: CommandChipsProps) {
  const chips = [
    {
      label: 'What time is it?',
      icon: Clock3,
      onClick: onTime
    },
    {
      label: 'Search Wikipedia',
      icon: Search,
      onClick: onSearch
    },
    {
      label: 'Calculate 25*18',
      icon: Calculator,
      onClick: onCalculate
    }
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => {
        const Icon = chip.icon;

        return (
          <button
            key={chip.label}
            type="button"
            onClick={chip.onClick}
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/65 px-3.5 py-2 text-sm text-slate-200 transition hover:border-teal-400/35 hover:bg-teal-400/10 hover:text-white"
          >
            <Icon className="h-3.5 w-3.5 text-teal-300" />
            <span>{chip.label}</span>
          </button>
        );
      })}
    </div>
  );
}