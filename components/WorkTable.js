export const WorkTable = ({ products, selectedId, onSelect }) => (
  <section className="section wrap" aria-labelledby="history-title">
    <h2 id="history-title" className="section__title">
      Where I&apos;ve worked
    </h2>
    <table className="history">
      <thead>
        <tr>
          <th scope="col">Product</th>
          <th scope="col">Role</th>
          <th scope="col">Where and when</th>
          <th scope="col">Best result</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => {
          const isSelected = product.id === selectedId;
          return (
            <tr
              key={product.id}
              className={isSelected ? "is-selected" : undefined}
              onClick={() => onSelect(product.id, { fromTable: true })}
            >
              <th scope="row">
                <button
                  type="button"
                  className="history__pick"
                  aria-pressed={isSelected}
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelect(product.id, { fromTable: true });
                  }}
                >
                  {product.name}
                </button>
              </th>
              <td data-label="Role">{product.role}</td>
              <td data-label="Where and when">
                {product.when ? `${product.where}, ${product.when}` : product.where}
              </td>
              <td data-label="Best result">{product.notification}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </section>
);
