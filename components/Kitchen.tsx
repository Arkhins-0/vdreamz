import Image from "next/image";
import { galleryPhotos as shown } from "@/lib/photos";
import s from "./Kitchen.module.css";

export default function Kitchen() {
  return (
    <section className={`section ${s.section}`} id="kitchen">
      <div className="wrap">
        <p className="kicker">From our kitchen</p>
        <h2>
          Cooked fresh, <em>served warm</em>
        </h2>
        <ul className={s.grid}>
          {shown.map((p) => (
            <li key={p.src}>
              <figure>
                <div className={s.frame}>
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 360px" />
                </div>
                <figcaption>{p.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
