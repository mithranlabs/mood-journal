import { useState } from "react";
import EntryCard from "../components/EntryCard";

function History({ entries }) {

  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const filteredEntries = entries.filter((entry) => {

    const matchesSearch =
      entry.vibe.toLowerCase().includes(search.toLowerCase()) ||
      entry.note.toLowerCase().includes(search.toLowerCase());

    const matchesDate =
      !dateFilter ||
      entry.time.includes(dateFilter);

    return matchesSearch && matchesDate;
  });

  return (
    <div className="flex-1 px-6 py-10 max-w-7xl mx-auto">

      {/* TITLE */}
      <div className="mb-10">

        <h1 className="text-6xl font-bold mb-4">
          History
        </h1>

        <p className="text-gray-400 text-lg">
          Browse your emotional archive.
        </p>

      </div>

      {/* FILTERS */}
      <div className="grid md:grid-cols-2 gap-5 mb-10">

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search vibes or notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="
            w-full
            p-4
            rounded-2xl
            bg-white/10
            border border-white/10
            outline-none
          "
        />

        {/* DATE */}
        <input
          type="text"
          placeholder="Search date (example: 6/5/2026)"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="
            w-full
            p-4
            rounded-2xl
            bg-white/10
            border border-white/10
            outline-none
          "
        />

      </div>

      {/* RESULTS */}
      <div className="masonry-grid">

        {filteredEntries.map((entry, index) => (
          <EntryCard key={index} entry={entry} />
        ))}

      </div>

    </div>
  );
}

export default History;