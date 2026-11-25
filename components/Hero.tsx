import Image from "next/image";
import { site, tel, whatsapp } from "@/lib/site";
import { heroPhoto as hero } from "@/lib/photos";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={s.hero} id="top">
      <div className={`wrap ${s.inner}`}>
        <div className={s.text}>
          <p className="kicker">Catering · Koyambedu, Chennai</p>
          <h1 className={s.title}>
            Taste the <em>difference.</em>
          </h1>
          <p className={s.lede}>
            Weddings, receptions, birthdays, housewarmings and office lunches. We cook, deliver and serve, so you can
            enjoy the day with your guests.
          </p>
          <div className={s.actions}>
            <a href={whatsapp()} target="_blank" rel="noopener" className="btn">
              Chat on WhatsApp
            </a>
            <a href={tel} className="btn btn-quiet">
              Call {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className={s.photo}>
          <Image src={hero.src} alt={hero.alt} fill priority sizes="(max-width: 860px) 100vw, 480px" />
        </div>
      </div>

      <ul className={`wrap ${s.facts}`}>
        <li>{site.iso} certified</li>
        <li>FSSAI licensed</li>
        <li>Door delivery available</li>
      </ul>
    </section>
  );
}
