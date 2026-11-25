import s from "./Menu.module.css";

// Typical Chennai catering. The owner should confirm or replace this list.
const menu: { name: string; when: string; dishes: string }[] = [
  { name: "Welcome drinks", when: "As guests arrive", dishes: "Fresh juices, rose milk, buttermilk, badam milk, filter coffee" },
  { name: "Tiffin", when: "Morning functions", dishes: "Idli, dosa, ven pongal, medu vada, kesari, sambar and three chutneys" },
  { name: "Banana-leaf meals", when: "Lunch", dishes: "Rice, sambar, rasam, kootu, poriyal, avial, appalam, pickle, curd, payasam" },
  { name: "Biryani & non-veg", when: "Lunch or dinner", dishes: "Chicken and mutton biryani, chicken 65, pepper chicken, fish fry, egg masala" },
  { name: "Veg biryani & rice", when: "Lunch or dinner", dishes: "Veg biryani, ghee rice, lemon rice, tamarind rice, curd rice" },
  { name: "Starters & snacks", when: "Evenings and parties", dishes: "Gobi 65, paneer tikka, cutlets, samosa, bajji, bonda" },
  { name: "North Indian", when: "For a mixed crowd", dishes: "Chapati, parotta, naan, paneer butter masala, dal, kurma" },
  { name: "Sweets & desserts", when: "To finish", dishes: "Paal payasam, kesari, halwa, gulab jamun, jangiri, ice cream" },
];

export default function Menu() {
  return (
    <section className="section" id="menu">
      <div className={`wrap ${s.inner}`}>
        <div className={s.side}>
          <p className="kicker">Menu</p>
          <h2>
            Planned <em>with you</em>
          </h2>
          <p className={s.sub}>
            Every menu is made for the event: vegetarian or non-vegetarian, a few dishes or the full leaf. These are
            the dishes most of our menus start from. Ask us for anything that isn&rsquo;t here.
          </p>
        </div>
        <dl className={s.list}>
          {menu.map((m) => (
            <div key={m.name} className={s.row}>
              <dt>
                {m.name}
                <span>{m.when}</span>
              </dt>
              <dd>{m.dishes}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
