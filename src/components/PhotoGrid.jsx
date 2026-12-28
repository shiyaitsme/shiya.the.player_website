import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Lightbox from './Lightbox'

/** Masonry wall for the 'photography' category — CSS `columns` (not `grid`)
 *  so photos of any aspect ratio stack at their own native height instead of
 *  being cropped into uniform cells. No titles/copy; click opens Lightbox.
 *  The wall loads 800px-wide WebP thumbnails from photography/thumbs/; the
 *  Lightbox still shows the full 2400px JPEG. */
const thumbFor = (src) => src.replace(/\/photography\/([^/]+)\.jpe?g$/i, '/photography/thumbs/$1.webp')
export default function PhotoGrid({ works }) {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <>
      <div className="columns-2 gap-3 sm:columns-3 md:columns-4 md:gap-4">
        {works.map((w, i) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setOpenIndex(i)}
            className="mb-3 block w-full break-inside-avoid overflow-hidden transition duration-300 hover:-translate-y-1 hover:invert md:mb-4"
          >
            <img
              src={thumbFor(w.image)}
              alt="photography"
              className="block h-auto w-full"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                // no thumbnail yet (e.g. a newly added photo): use the full file
                if (e.currentTarget.src !== new URL(w.image, location.href).href) e.currentTarget.src = w.image
              }}
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            works={works}
            index={openIndex}
            onClose={() => setOpenIndex(null)}
            onNavigate={setOpenIndex}
          />
        )}
      </AnimatePresence>
    </>
  )
}
