import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { LINEUP_ACTS, STAGE_FILTERS, StageId } from '../data/festivalData';

export const LineupSection: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<StageId>('all');
  const [query, setQuery] = useState('');

  const filteredActs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LINEUP_ACTS.filter((act) => {
      const stageMatch = selectedStage === 'all' || act.stage === selectedStage;
      const textMatch =
        !q ||
        act.name.toLowerCase().includes(q) ||
        act.role.toLowerCase().includes(q) ||
        act.note.toLowerCase().includes(q);
      return stageMatch && textMatch;
    });
  }, [selectedStage, query]);

  return (
    <section id="lineup" className="py-16 sm:py-20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#F59E0B]">
              01. Official Lineup &amp; Stage Schedule
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#F7F3EE]">
              Every Act Trapped Inside Kong Studios
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B8ACA2] max-w-2xl">
              Filter by unauthorized stage or search for your favorite world leader, streamer, squid idol, or rapper nobody likes.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-[#B8ACA2] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lineup (e.g. Rod Wave)"
              aria-label="Search lineup"
              className="w-full pl-9 pr-4 py-2.5 rounded-md bg-[#1C1816] border border-white/15 text-sm text-[#F7F3EE] placeholder:text-[#877B72] focus:outline-none focus:border-[#F59E0B]"
            />
          </div>
        </div>

        {/* Interactive Stage Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter lineup by stage"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#1C1816] border border-white/10 rounded-lg mb-8 w-fit"
        >
          {STAGE_FILTERS.map((stage) => {
            const active = selectedStage === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedStage(stage.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#D92323] text-white'
                    : 'text-[#B8ACA2] hover:text-[#F7F3EE] hover:bg-white/5'
                }`}
              >
                {stage.label}
              </button>
            );
          })}
        </div>

        {/* Lineup Grid */}
        {filteredActs.length === 0 ? (
          <div className="bg-[#1C1816] border border-white/10 rounded-xl p-10 text-center">
            <p className="text-base font-medium text-[#F7F3EE]">
              No artists matched &ldquo;{query}&rdquo; on this stage.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedStage('all');
              }}
              className="mt-4 px-4 py-2 rounded-md bg-[#26201D] hover:bg-[#322A26] text-sm font-medium text-[#F7F3EE] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredActs.map((act) => (
              <article
                key={act.id}
                className="bg-[#1C1816] border border-white/10 rounded-xl p-5 flex flex-col justify-between transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center flex-wrap gap-2 text-xs text-[#B8ACA2]">
                    <span
                      className={
                        act.billing === 'Headliner'
                          ? 'text-[#F59E0B] font-semibold'
                          : act.billing === 'Clearance Slot'
                          ? 'text-[#877B72]'
                          : 'text-[#D6CBC2]'
                      }
                    >
                      {act.billing}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{act.stageName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{act.setTime}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold text-[#F7F3EE]">
                    {act.name}
                  </h3>
                  <p className="text-xs font-medium text-[#D92323] mt-0.5">
                    {act.role}
                  </p>
                  <p className="mt-3 text-sm text-[#B8ACA2] leading-relaxed">
                    {act.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
