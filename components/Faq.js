import { faq } from "../config/config";

export const Faq = () => (
  <section id="faq" className="section wrap" aria-labelledby="faq-title">
    <h2 id="faq-title" className="section__title">
      {faq.title}
    </h2>
    <div className="faq__list">
      {faq.items.map((item) => (
        <details key={item.q} className="faq__item">
          <summary className="faq__q">{item.q}</summary>
          <p className="faq__a">{item.a}</p>
        </details>
      ))}
    </div>
  </section>
);
