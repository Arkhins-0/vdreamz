import Image from "next/image";
import { servicePhotos } from "@/lib/photos";
import s from "./Services.module.css";

const styles = [
  {
    name: "Banana-leaf service",
    text: "The traditional way: guests seated in rows and every dish served onto the leaf, course by course.",
    photo: servicePhotos.leaf,
  },
  {
    name: "Buffet",
    text: "A spread laid out for guests to help themselves, kept fresh and topped up through the event.",
    photo: servicePhotos.buffet,
  },
  {
    name: "Live counters",
    text: "Dosa and uttapam made in front of your guests, hot off the tawa.",
    photo: servicePhotos.live,
  },
  {
    name: "Bulk orders",
    text: "Biryani and meals cooked in quantity and brought to your home, office or hall, ready to serve.",
    photo: servicePhotos.delivered,
  },
];

export default function Services() {
  return (
    <section className={`section ${s.section}`} id="services">
      <div className="wrap">
        <div className={s.head}>
          <p className="kicker">How we serve</p>
          <h2>
            Served the way <em>your event needs</em>
          </h2>
        </div>
        <ol className={s.grid}>
          {styles.map((x, i) => (
            <li key={x.name}>
              <div className={s.photo}>
                <Image src={x.photo.src} alt={x.photo.alt} fill sizes="(max-width: 520px) 100vw, (max-width: 960px) 50vw, 270px" />
              </div>
              <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{x.name}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
