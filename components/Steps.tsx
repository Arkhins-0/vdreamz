import s from "./Steps.module.css";

const steps = [
  { name: "Say hello", text: "Message us on WhatsApp, write an email or call. Tell us the occasion, the date and how many guests." },
  { name: "Plan the menu", text: "We suggest a menu for your event and budget, and change it until it is right for you." },
  { name: "Confirm", text: "Fix the menu, the guest count and the serving style. We note the venue and the timings." },
  { name: "We cook and serve", text: "Fresh on the day, brought to your venue on time, and served the way you chose." },
];

export default function Steps() {
  return (
    <section className={`section ${s.section}`} id="how">
      <div className="wrap">
        <p className="kicker">Booking</p>
        <h2>
          From first message <em>to last guest</em>
        </h2>
        <ol className={s.list}>
          {steps.map((x, i) => (
            <li key={x.name}>
              <span className={s.num}>{i + 1}</span>
              <div>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
