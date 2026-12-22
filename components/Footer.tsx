import Image from "next/image";
import { site } from "@/lib/site";
import s from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.top}`}>
        <Image src="/logo.png" alt={site.name} width={404} height={462} className={s.logo} />
        <p className={s.line}>
          {site.address.line1}, {site.address.line2}, {site.address.city} {site.address.pin}
          <br />
          {site.iso} · FSSAI {site.fssai} · Door delivery available
        </p>
      </div>
      <div className={`wrap ${s.bottom}`}>
        <p>
          © {year} {site.name}
        </p>
        <a href="https://arkhins.com" target="_blank" rel="noopener" className={s.credit}>
          Built by
          {/* eslint-disable-next-line @next/next/no-img-element -- an 18px mark, no need for next/image */}
          <img src="/arkhins.svg" alt="" width={18} height={18} className={s.mark} />
          <strong>Arkhins Studio</strong>
        </a>
      </div>
    </footer>
  );
}
