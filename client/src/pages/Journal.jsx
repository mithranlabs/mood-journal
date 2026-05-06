import { useState } from "react";
import EmojiPicker from "emoji-picker-react";
import axios from "axios";

import { generateTheme } from "../utils/themeEngine";
import EntryCard from "../components/EntryCard";

function Journal({ entries, setEntries }) {

  const [selectedEmoji, setSelectedEmoji] = useState("🥹");
  const [showPicker, setShowPicker] = useState(false);

  const [vibe, setVibe] = useState("");
  const [note, setNote] = useState("");

  const saveEntry = async () => {

    if (!note || !vibe) return;

    const theme = generateTheme(vibe);

    const newEntry = {
      emoji: selectedEmoji,
      vibe,
      note,
      gradient: theme.gradient,
      image: theme.image,
      tags: theme.tags,
      glow: theme.glow,
      time: new Date().toLocaleString(),
    };

    try {

      const res = await axios.post(
        "http://localhost:5000/api/moods",
        newEntry
      );

      setEntries([res.data, ...entries]);

      setVibe("");
      setNote("");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex-1 px-6 py-10 max-w-7xl mx-auto">

      {/* TITLE */}
      <div className="mb-10">

        <h1 className="text-6xl font-bold mb-4">
          Emotional Timeline
        </h1>

        <p className="text-gray-400 text-lg">
          Turn your feelings into cinematic moments.
        </p>

      </div>

      {/* GRID */}
      <div className="grid xl:grid-cols-[0.85fr_1.15fr] gap-8">

        {/* LEFT */}
        <div>

          <div className="
            bg-white/10
            border border-white/10
            backdrop-blur-xl
            rounded-[32px]
            p-8
            sticky top-10
          ">

            {/* EMOJI */}
            <div className="relative mb-8">

              <button
                onClick={() => setShowPicker(!showPicker)}
                className="
                  text-6xl
                  bg-white/10
                  hover:bg-white/20
                  transition
                  p-5
                  rounded-[28px]
                "
              >
                {selectedEmoji}
              </button>

              {showPicker && (
                <div className="absolute mt-4 z-50">
                  <EmojiPicker
                    theme="dark"
                    onEmojiClick={(emojiData) => {
                      setSelectedEmoji(emojiData.emoji);
                      setShowPicker(false);
                    }}
                  />
                </div>
              )}

            </div>

            {/* INPUT */}
            <input
              type="text"
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
              placeholder="Describe your vibe..."
              className="
                w-full
                p-4
                rounded-2xl
                bg-black/30
                border border-white/10
                mb-5
                outline-none
              "
            />

            {/* NOTE */}
            <textarea
              rows="6"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What's on your mind?"
              className="
                w-full
                p-4
                rounded-2xl
                bg-black/30
                border border-white/10
                resize-none
                outline-none
                mb-5
              "
            ></textarea>

            {/* BUTTON */}
            <button
              onClick={saveEntry}
              className="
                w-full
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-purple-500
                to-pink-500
                font-semibold
                transition
                hover:scale-[1.02]
              "
            >
              Save Emotion
            </button>

          </div>

        </div>

        {/* RIGHT */}
        <div>

          <div className="masonry-grid">

            {entries.slice(0, 6).map((entry, index) => (
              <EntryCard key={index} entry={entry} />
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Journal;