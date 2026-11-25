import Image from "next/image";
import { hallPhoto as p } from "@/lib/photos";
import s from "./Hall.module.css";

// A wide photo between sections: a full hall, served by the team.
export default function Hall() {
  return (
    <figure className={s.band}>
      <Image src={p.src} alt={p.alt} fill sizes="100vw" />
      <figcaption className={s.caption}>
        <span>Row after row,</span> every leaf served on time.
      </figcaption>
    </figure>
  );
}
