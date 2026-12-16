import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm">Tools</h3>
            <ul className="space-y-2">
              <li><Link href="/nato-phonetic-alphabet-translator" className="text-gray-400 hover:text-white text-sm">Translator</Link></li>
              <li><Link href="/nato-phonetic-alphabet-quiz" className="text-gray-400 hover:text-white text-sm">Practice Quiz</Link></li>
              <li><Link href="/nato-phonetic-alphabet-numbers" className="text-gray-400 hover:text-white text-sm">Numbers 0-9</Link></li>
              <li><Link href="/nato-phonetic-alphabet-chart" className="text-gray-400 hover:text-white text-sm">Printable Chart</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm">Reference</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white text-sm">NATO Phonetic Alphabet A-Z</Link></li>
              <li><Link href="/military-alphabet" className="text-gray-400 hover:text-white text-sm">Military Alphabet</Link></li>
              <li><Link href="/aviation-alphabet" className="text-gray-400 hover:text-white text-sm">Aviation Alphabet</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm">About</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              The 26-word ICAO/NATO radiotelephony spelling alphabet (effective 1 March 1956),
              with pronunciations, audio and free tools.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-800 text-center text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} NATO Alphabet. Free reference and tools for the NATO phonetic alphabet.</p>
        </div>
      </div>
    </footer>
  );
}
