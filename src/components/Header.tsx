import Link from 'next/link';

const NAV_ITEMS = [
  { href: '/', label: 'Overview' },
  { href: '/nato-phonetic-alphabet-chart', label: 'Chart' },
  { href: '/nato-phonetic-alphabet-translator', label: 'Translator' },
  { href: '/nato-phonetic-alphabet-quiz', label: 'Quiz' },
  { href: '/nato-phonetic-alphabet-numbers', label: 'Numbers' },
  { href: '/military-alphabet', label: 'Military' },
  { href: '/aviation-alphabet', label: 'Aviation' },
];

export default function Header() {
  return (
    <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg shrink-0">
          <span className="text-green-400 font-mono text-sm">Alfa·Bravo</span>
          <span className="hidden sm:inline">NATO Alphabet</span>
        </Link>
        <nav className="flex items-center gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-2.5 py-1.5 text-sm text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
