import Link from 'next/link'

/** [words](address) becomes a link. */
export const withLinks = (text: string) =>
  text.split(/\[(.+?)\]\((.+?)\)/).map((part, i, parts) =>
    i % 3 === 1 ? (
      <Link key={i} href={parts[i + 1]} className="text-link underline">
        {part}
      </Link>
    ) : (
      i % 3 === 0 && part
    )
  )
