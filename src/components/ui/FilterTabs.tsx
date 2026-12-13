import { motion } from 'motion/react';

export interface TabItem {
  id: string;
  label: string;
}

interface FilterTabsProps {
  tabs: TabItem[];
  active: string;
  onChange: (id: string) => void;
  label: string;
}

/** Pill filter tabs with a sliding active indicator. */
export function FilterTabs({ tabs, active, onChange, label }: FilterTabsProps) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors duration-300 ${
              isActive ? 'text-noir' : 'border border-cream/20 text-cream/80 hover:border-gold hover:text-gold'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-gold"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
