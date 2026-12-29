import DecryptText from '@/components/ui/DecryptText'
import type { SocialLink } from '@/constants/content'
import { socialFont } from '@/styles/fonts'

type SocialLinksProps = {
  socials: SocialLink[]
  location: string
}

const zerosAndOnes = { delay: 900, maskLength: 32 }

export default function SocialLinks({ socials, location }: SocialLinksProps) {
  return (
    <address
      className={`${socialFont.className} text-link mt-4 w-fit space-y-1 text-[13px] tracking-[0.12em] uppercase not-italic md:text-[16px] md:tracking-[0.18em]`}
    >
      <p>
        <span className="inline-block px-1 py-0.5">
          <DecryptText text={location} {...zerosAndOnes} />
        </span>
      </p>
      {socials.map((social) => (
        <p key={social.href}>
          <a
            href={social.href}
            className="inline-block px-1 py-0.5 hover:bg-[#b00020] hover:text-white"
          >
            <DecryptText text={social.text} {...zerosAndOnes} />
          </a>
        </p>
      ))}
    </address>
  )
}
