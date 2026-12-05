import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone, Pickaxe, Search } from 'lucide-react'
import { FooterRope } from '@/components/footer-rope'

const COMPANY_LOGO_SOURCE = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/HZEN_LOGO-py7KvtqWogLVOUJeWHq73F5oXpWkow.png'

function CompanyLogo({ className }: { className: string }) {
  return <Image src={COMPANY_LOGO_SOURCE} alt="Himalayan Zen Adventure Treks — Trekking, Mountaineering, Pilgrimage" width={2360} height={1024} unoptimized className={className} />
}

export function SiteHeader({ dark = false, landing = false }: { dark?: boolean; landing?: boolean }) {
  if (landing) {
    return (
      <header className="site-header site-header-landing">
        <div className="landing-shell landing-header-inner">
          <Link href="/" className="landing-wordmark" aria-label="Himalayan Zen home"><CompanyLogo className="landing-brand-logo" /></Link>
          <nav className="landing-nav" aria-label="Main navigation"><Link href="/expeditions">EXPEDITIONS</Link><Link href="/expeditions#expedition-grid">TREKS</Link><Link href="/courses">COURSES</Link><Link href="/about">ABOUT US</Link><Link href="/dispatches">STORIES</Link></nav>
          <div className="landing-header-actions"><a className="landing-phone" href="tel:+15039982034"><Phone size={13} /> +1.503.998.2034</a><Link className="landing-search" href="#finder" aria-label="Find an expedition"><Search size={15} /></Link><Link className="landing-button landing-button-blue landing-book" href="/inquire">BOOK A TRIP <ArrowRight size={13} /></Link></div>
        </div>
      </header>
    )
  }

  return <header className={`site-header${dark ? ' site-header-dark' : ''}`}><div className="shell header-inner"><Link href="/" className="wordmark" aria-label="Himalayan Zen home"><CompanyLogo className="default-brand-logo" /></Link><nav className="main-nav" aria-label="Main navigation"><Link href="/expeditions">EXPEDITIONS</Link><Link href="/about">OUR APPROACH</Link><Link href="/expeditions/everest">EVEREST 2027</Link></nav><Link href="/inquire" className="header-cta">TALK TO A GUIDE <span aria-hidden="true">↗</span></Link></div></header>
}

export function ExpeditionHeader() {
  return (
    <>
      <div className="ev-utility-bar"><div className="ev-shell"><span>PORTLAND, OR&nbsp; • &nbsp;KATHMANDU&nbsp; | &nbsp;N 27°59′17″ E 86°55′31″&nbsp; • &nbsp;8,848.86M</span><a href="tel:+15039982034">DIRECT: +1–503–998–2034</a></div></div>
      <header className="ev-site-header"><div className="ev-shell ev-header-inner"><Link href="/" className="ev-brand" aria-label="Himalayan Zen home"><CompanyLogo className="ev-brand-logo" /></Link><nav className="ev-main-nav" aria-label="Main navigation"><Link href="/expeditions">EXPEDITIONS</Link><Link href="/expeditions#expedition-grid">TREKS &amp; KORA</Link><Link href="/courses">COURSES &amp; US</Link><Link href="/about">ABOUT US</Link><Link href="/dispatches">DISPATCHES</Link></nav><div className="ev-header-actions"><Link className="ev-header-search" href="/inquire" aria-label="Contact the expedition desk"><Search size={19} /></Link><a className="ev-header-phone" href="tel:+15039982034"><span>EXPEDITION DESK</span><strong>+1–503–998–2034</strong></a><Link href="/inquire" className="ev-header-book">INQUIRE / BOOK TRIP <ArrowRight size={14} /></Link><span className="ev-account-mark" aria-hidden="true">HZ</span></div></div></header>
    </>
  )
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="shell footer-top"><Link href="/" className="wordmark footer-mark" aria-label="Himalayan Zen home"><CompanyLogo className="default-brand-logo" /></Link><p>GOOD JUDGMENT IS THE<br />BEST GEAR YOU CAN CARRY.</p><a href="mailto:hello@himalayanzen.com">HELLO@HIMALAYANZEN.COM ↗</a></div><div className="shell footer-bottom"><span>PORTLAND, OREGON · KATHMANDU, NEPAL</span><span>© 2026 HIMALAYAN ZEN ADVENTURE CO.</span><Link href="/expeditions/everest">EVEREST SOUTH COL · SPRING 2027</Link></div></footer>
}

export function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="landing-shell footer-ascent-intro">
        <div>
          <span className="footer-ascent-eyebrow"><Pickaxe size={16} aria-hidden="true" /> THE JOURNEY CONTINUES</span>
          <h2>THE MOUNTAINS<br /><span>ARE CALLING.</span></h2>
        </div>
        <div className="footer-ascent-invitation">
          <p>Wherever your next trail leads, we&apos;re here to help you find your way.</p>
          <Link href="/inquire" className="footer-ascent-link">TALK TO A GUIDE <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <FooterRope />
      </div>
      <div className="footer-landscape">
        <div className="footer-peak-intro"><span>THE KHUMBU HIMALAYA</span><p>CHOOSE YOUR NEXT PEAK <span aria-hidden="true">↗</span></p><small>EVEREST &amp; NUPTSE · VIEW FROM KALA PATTHAR</small><Link href="/expeditions" className="footer-all-peaks">EXPLORE ALL EXPEDITIONS <ArrowRight size={13} aria-hidden="true" /></Link></div>
        <div className="footer-peak-scroll" role="region" aria-label="Mountain panorama, scroll horizontally to explore" tabIndex={0}>
          <div className="footer-peak-map">
            <nav className="footer-peaks" aria-label="Explore mountain expeditions">
              <Link className="footer-peak footer-peak-everest" href="/expeditions/everest"><strong>MT. EVEREST</strong><span>8,848.86 M</span></Link>
              <Link className="footer-peak footer-peak-nuptse" href="/expeditions"><strong>NUPTSE</strong><span>7,861 M</span></Link>
            </nav>
            <Image className="footer-mountain-art" src="/everest-range-illustration.png" alt="" width={2784} height={1554} sizes="(max-width: 700px) 760px, 100vw" />
            <Image className="footer-yeti footer-yeti-left" src="/footer-yeti-left.png" alt="" width={55} height={76} />
            <Image className="footer-yeti footer-yeti-monk" src="/footer-yeti-monk.png" alt="" width={60} height={68} />
            <Image className="footer-yeti footer-yeti-right" src="/footer-yeti-right.png" alt="" width={60} height={80} />
          </div>
        </div>
        <div className="landing-shell landing-footer-grid">
          <div className="landing-footer-brand"><Link href="/" className="landing-wordmark" aria-label="Himalayan Zen home"><CompanyLogo className="landing-footer-logo" /></Link><p>Small-team Himalayan adventures, guided with care from Portland to Kathmandu.</p><div className="landing-socials"><a href="https://instagram.com" aria-label="Instagram">IG</a><a href="https://facebook.com" aria-label="Facebook">f</a><a href="https://youtube.com" aria-label="YouTube">YT</a><a href="mailto:himalayan.zen.adventure@gmail.com" aria-label="Email">@</a></div></div>
          <div className="landing-footer-column"><h3>TREKS &amp; KORA</h3><Link href="/expeditions#expedition-grid">Everest Base Camp</Link><Link href="/expeditions#expedition-grid">Gokyo Ri Lakes</Link><Link href="/expeditions#expedition-grid">Annapurna Sanctuary</Link><Link href="/expeditions#expedition-grid">Mount Kailash Yatra</Link><Link href="/expeditions#expedition-grid">Langtang Gosaikunda</Link></div>
          <div className="landing-footer-column"><h3>COURSES &amp; US</h3><Link href="/courses">Mt. Hood Preparation</Link><Link href="/courses">Alpine Glacier Skills</Link><Link href="/courses">High-Altitude Prep</Link><Link href="/courses">Portland Gear Audits</Link><Link href="/courses">Private Guiding</Link></div>
          <div className="landing-footer-column landing-hq"><h3>HQ BASES</h3><strong>PORTLAND, OREGON</strong><span>97220, United States</span><strong>KATHMANDU, NEPAL</strong><span>Thamel Outfitter Station</span><a href="tel:+15039982034"><Phone size={12} /> +1-503-998-2034</a></div>
        </div>
      </div>
      <div className="landing-shell landing-legal"><span>© 2024–2026 Himalayan Zen Adventure Treks LLC. All Rights Reserved.</span><div><Link href="/">Privacy Policy</Link><Link href="/">Expedition Terms</Link><Link href="/">Leave No Trace</Link><a href="https://commons.wikimedia.org/wiki/File:Panoramique_mont_Everest.jpg">Mountain image source</a></div></div>
    </footer>
  )
}
