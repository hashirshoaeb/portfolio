export const ProductDetails = ({ product, picked }) => (
  <div className="details">
    <p className="visually-hidden" aria-live="polite">
      {picked ? `Showing ${product.name}` : ""}
    </p>
    <div
      key={product.id}
      className={`details__inner${picked ? " details__inner--picked" : ""}`}
    >
      <p className="details__meta">
        {product.when ? `${product.where}, ${product.when}` : product.where}
      </p>
      <h3 className="details__name">{product.name}</h3>
      <p className="details__role">{product.role}</p>
      <p className="details__desc">{product.description}</p>

      <ul className="details__results">
        {product.results.map((result) => (
          <li key={result}>{result}</li>
        ))}
      </ul>

      <p className="details__stack">
        <span className="visually-hidden">Stack: </span>
        {product.stack.join(", ")}
      </p>

      {product.links.length > 0 && (
        <ul className="details__links">
          {product.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer">
                {link.title}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
);
