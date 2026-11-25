import Image from "next/image";
import { site } from "@/lib/site";
import { teamPhoto as p } from "@/lib/photos";
import s from "./About.module.css";

export default function About() {
  return (
    <section className="section" id="about">
      <div className={`wrap ${s.inner}`}>
        <figure className={s.figure}>
          <div className={s.photo}>
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 860px) 100vw, 520px" />
          </div>
          <figcaption>The VDreamz team</figcaption>
        </figure>
        <div>
          <p className="kicker">About us</p>
          <h2>
            A Chennai kitchen, <em>cooking for your people</em>
          </h2>
          <div className={s.body}>
            <p>
              VDreamz Caters is a catering kitchen in Koyambedu, Chennai. We cook for weddings and engagements,
              receptions and birthdays, housewarmings and office events, for a small family gathering or a full hall.
            </p>
            <p>
              The food is the kind people grow up with: soft idlis and crisp vadas in the morning, a full banana-leaf
              meal at noon, biryani and sweets for the evening. Every menu is planned with you, cooked fresh on the
              day and brought to your venue.
            </p>
            <p>
              Our own team serves it: in uniform, hair covered and gloves on, moving down the rows so every leaf is
              filled and no guest waits.
            </p>
            <p>
              Our kitchen follows {site.iso} certified processes and holds an FSSAI licence, so the care you see on
              the leaf starts long before it.
            </p>
          </div>
          <dl className={s.facts}>
            <div>
              <dt>{site.iso}</dt>
              <dd>Certified quality processes</dd>
            </div>
            <div>
              <dt>FSSAI</dt>
              <dd>Licence {site.fssai}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>To your door or hall</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
