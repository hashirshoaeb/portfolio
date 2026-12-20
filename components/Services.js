import { appCheckMailto, person, services } from "../config/config";

const mailFor = (pkg) =>
  pkg.id === "check"
    ? appCheckMailto
    : `mailto:${person.email}?subject=${encodeURIComponent(pkg.name)}`;

export const Services = () => (
  <section id="services" className="section wrap" aria-labelledby="services-title">
    <h2 id="services-title" className="section__title">
      {services.title}
    </h2>
    <p className="services__lead">{services.lead}</p>

    <ul className="offers">
      {services.packages.map((pkg) => (
        <li
          key={pkg.id}
          className={`offer${pkg.id === "check" ? " offer--free" : ""}`}
        >
          <div className="offer__what">
            <h3 className="offer__name">{pkg.name}</h3>
            <p className="offer__summary">{pkg.summary}</p>
          </div>
          <p className="offer__includes">{pkg.includes}</p>
          <div className="offer__cost">
            <p className="offer__price">{pkg.price}</p>
            <p className="offer__time">{pkg.time}</p>
            <a className="text-link" href={mailFor(pkg)}>
              {pkg.cta}
            </a>
          </div>
        </li>
      ))}
    </ul>

    <p className="services__how">{services.howItRuns}</p>
  </section>
);
