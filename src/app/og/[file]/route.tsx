import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { CONTENT } from '@/constants/content'
import { projects } from '@/constants/projects'
import { type WireName, WIRES } from '@/lib/wires'

// The pictures that LinkedIn, Teams and others show next to a link. Made once, during the build.
export const dynamic = 'force-static'
export const dynamicParams = false

const PAGES = [
  {
    name: 'home',
    title: CONTENT.headline,
    line: `${CONTENT.name}\n${CONTENT.role}`,
  },
  {
    name: 'projects',
    title: 'Projects',
    line: 'Things I built at work and after hours.',
    wires: projects.slice(0, 6).map(({ wire }) => wire),
  },
  ...projects.map(({ slug, title, line, wire, steps }) => ({
    name: slug,
    title,
    line,
    wires: [...new Set([wire, ...steps.map((step) => step.wire)])].slice(0, 6),
  })),
]

export const generateStaticParams = () =>
  PAGES.map(({ name }) => ({ file: `${name}.png` }))

/** The drawings on one line that runs across the whole picture. */
const oneLine = (wires: WireName[]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="190" fill="none" stroke="#222831" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${wires
    .map((name, i) => {
      const [start, end] = [i ? -14 : -50, i < wires.length - 1 ? 114 : 200]
      return `<path transform="translate(${i * 192 + 45} 20) scale(1.5)" d="M${start} 100H0${WIRES[name].slice(6)}H${end}"/>`
    })
    .join('')}</svg>`

const font = (file: string) =>
  readFile(join(process.cwd(), 'assets/fonts', file))
const inline = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`

export async function GET(
  _: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const { file } = await params
  const { title, line, wires } = PAGES.find((p) => `${p.name}.png` === file)!
  const lines = Array.from({ length: 30 }, (_, i) => i * 40 + 20)
  const grid = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="g" cx="1" cy="1" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="m"><rect width="1200" height="630" fill="url(#g)"/></mask></defs><g mask="url(#m)" stroke="#888">${lines.map((v) => `<path d="M0 ${v}H1200M${v} 0V630"/>`).join('')}</g></svg>`

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 72px 60px',
        background: '#d3c6b6',
        color: '#222831',
        fontFamily: 'Figtree',
      }}
    >
      {/* eslint-disable @next/next/no-img-element */}
      <img
        src={inline(grid)}
        width={1200}
        height={630}
        style={{ position: 'absolute', top: 0, left: 0 }}
        alt=""
      />
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontFamily: 'Sirin Stencil',
            fontSize: !wires ? 92 : title.length > 26 ? 60 : 76,
            lineHeight: 1.15,
            whiteSpace: 'pre-line',
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 18,
            fontSize: 30,
            lineHeight: 1.35,
            color: '#454a53',
            whiteSpace: 'pre-line',
          }}
        >
          {line}
        </div>
      </div>
      {wires && (
        <img
          src={inline(oneLine(wires))}
          width={1200}
          height={190}
          style={{ margin: '0 0 0 -72px' }}
          alt=""
        />
      )}
      <div style={{ fontSize: 26, color: '#7a3a0c' }}>jakubborowy.com</div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Sirin Stencil',
          data: await font('SirinStencil-Regular.ttf'),
          weight: 400,
        },
        {
          name: 'Figtree',
          data: await font('Figtree-Regular.ttf'),
          weight: 400,
        },
      ],
    }
  )
}
