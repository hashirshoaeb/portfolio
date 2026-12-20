import { appCheckMailto, rescue } from "../config/config";

const Column = ({ side, data }) => (
  <div className={`rescue__col rescue__col--${side}`}>
    <h3 className="rescue__label">{data.label}</h3>
    <ul className="rescue__list">
      {data.items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

export const Rescue = () => (
  <section
    id="ai-apps"
    className="section wrap"
    aria-labelledby="rescue-title"
  >
    <h2 id="rescue-title" className="section__title">
      {rescue.title}
    </h2>
    <p className="rescue__lead">{rescue.lead}</p>

    <div className="rescue__compare">
      <Column side="before" data={rescue.before} />
      <span className="rescue__arrow" aria-hidden="true">
        →
      </span>
      <Column side="after" data={rescue.after} />
    </div>

    <div className="rescue__foot">
      <ul className="rescue__tags" aria-label="What I work with">
        {rescue.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <p className="rescue__open">
        <span className="rescue__dot" aria-hidden="true" />
        {rescue.availability}
      </p>
      <a className="button" href={appCheckMailto}>
        Get a free App Check
      </a>
    </div>
  </section>
);
