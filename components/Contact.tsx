import { site, tel, whatsapp, mailto } from "@/lib/site";
import s from "./Contact.module.css";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .3-3.4-.7-2.9-1.2-4.7-4.1-4.8-4.3-.1-.2-1.2-1.6-1.2-3s.7-2.2 1-2.5c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.3.7-.2l2 1c.3.1.5.2.6.3.1.2.1.7-.1 1.3z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7v1.8l8 5.2 8-5.2V7z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section className={s.section} id="contact">
      <div className={`wrap ${s.inner}`}>
        <p className="kicker">Contact</p>
        <h2 className={s.title}>
          Let&rsquo;s plan your <em>event</em>
        </h2>
        <p className={s.sub}>
          Choose how you&rsquo;d like to reach us. WhatsApp and email open with a message already written; just add your
          event details and send.
        </p>

        <div className={s.options}>
          <a href={whatsapp()} target="_blank" rel="noopener" className={s.option}>
            <WhatsAppIcon />
            <span>
              <strong>Chat on WhatsApp</strong>
              <small>{site.phoneDisplay}</small>
            </span>
          </a>
          <a href={mailto} className={s.option}>
            <MailIcon />
            <span>
              <strong>Send an email</strong>
              <small>{site.email}</small>
            </span>
          </a>
        </div>

        <p className={s.call}>
          Prefer to talk? Call <a href={tel}>{site.phoneDisplay}</a>
        </p>

        <address className={s.address}>
          {site.address.line1}, {site.address.line2}, {site.address.city} {site.address.pin}
          <span aria-hidden="true"> · </span>
          <a href={site.mapsUrl} target="_blank" rel="noopener">
            Open in Google Maps
          </a>
        </address>
      </div>
    </section>
  );
}
