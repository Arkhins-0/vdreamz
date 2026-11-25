import { site } from "@/lib/site";
import s from "./Faq.module.css";

// General answers. The owner should check them against how they actually work.
const faqs = [
  {
    q: "How early should we book?",
    a: "As early as you know the date. For weddings and large events, a few weeks ahead gives us time to plan the menu with you. For smaller orders, a few days is often enough, so do ask.",
  },
  {
    q: "Do you cater both vegetarian and non-vegetarian food?",
    a: "Yes. We can do a fully vegetarian menu, a non-vegetarian one, or both at the same event.",
  },
  {
    q: "What is the smallest order you take?",
    a: "We cook for small family functions as well as large halls. Tell us your guest count and we will tell you what we can do.",
  },
  {
    q: "Can we choose our own dishes?",
    a: "Of course. Our menu is a starting point. Add the dishes your family loves, leave out what you don't want, and we will plan around it.",
  },
  {
    q: "Which areas do you deliver to?",
    a: "Our kitchen is in Koyambedu, Chennai, and door delivery is available. Tell us your venue when you message us and we will confirm.",
  },
  {
    q: "Is your kitchen certified?",
    a: `Yes. We follow ${site.iso} certified processes and hold an FSSAI licence, number ${site.fssai}.`,
  },
];

export default function Faq() {
  return (
    <section className="section" id="faq">
      <div className={`wrap ${s.inner}`}>
        <div>
          <p className="kicker">Questions</p>
          <h2>
            Good to <em>know</em>
          </h2>
        </div>
        <div className={s.list}>
          {faqs.map((f) => (
            <details key={f.q} className={s.item}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
