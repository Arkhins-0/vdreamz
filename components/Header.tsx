import Image from "next/image";
import { site, tel } from "@/lib/site";
import s from "./Header.module.css";

export default function Header() {
  return (
    <header className={s.header}>
      <div className={`wrap ${s.inner}`}>
        <a href="#top" className={s.brand} aria-label={`${site.name}, back to top`}>
          <Image src="/mascot.png" alt="" width={404} height={287} className={s.mascot} priority />
          <Image src="/wordmark.png" alt={site.name} width={387} height={175} className={s.word} priority />
        </a>
        <nav className={s.nav} aria-label="Sections">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#menu">Menu</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href={tel} className={s.phone}>
          {site.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
