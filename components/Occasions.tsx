import { occasions } from "@/lib/site";
import s from "./Occasions.module.css";

export default function Occasions() {
  return (
    <section className="section" id="occasions">
      <div className={`wrap ${s.inner}`}>
        <div className={s.head}>
          <p className="kicker">Occasions</p>
          <h2>
            For every <em>celebration</em>
          </h2>
          <p className={s.sub}>Tell us the day and the number of guests. We plan the menu and the service around it.</p>
        </div>
        <ul className={s.list}>
          {occasions.map((o) => (
            <li key={o.name}>
              <h3>{o.name}</h3>
              <p>{o.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
