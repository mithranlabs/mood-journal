import { motion } from "framer-motion";

function EntryCard({ entry }) {

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="masonry-item"
    >

      <div
        className={`
          glow-card
          relative
          overflow-hidden
          rounded-[32px]
          border border-white/10
          min-h-[320px]
          ${entry.glow}
        `}
      >

        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage: `url(${entry.image})`,
          }}
        ></div>

        <div
          className={`
            absolute inset-0
            bg-gradient-to-b
            ${entry.gradient}
            opacity-80
          `}
        ></div>

        <div className="relative z-10 p-7 h-full flex flex-col justify-end">

          <div className="text-6xl mb-5">
            {entry.emoji}
          </div>

          <h2 className="text-3xl font-bold mb-3">
            {entry.vibe}
          </h2>

          <p className="text-gray-200 leading-7 mb-5">
            {entry.note}
          </p>

          <div className="flex flex-wrap gap-2 mb-5">

            {entry.tags?.map((tag, index) => (

              <span
                key={index}
                className="
                  px-3 py-1
                  rounded-full
                  bg-white/10
                  backdrop-blur-md
                  text-xs
                "
              >
                {tag}
              </span>

            ))}

          </div>

          <p className="text-sm text-gray-300">
            {entry.time}
          </p>

        </div>

      </div>

    </motion.div>
  );
}

export default EntryCard;