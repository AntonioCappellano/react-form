export default function Articles({ currentArticles, onDeleteArticle }) {
  return (
    <div>
      <h1>Articoli</h1>

      <ul className="list-group">
        {currentArticles.map((article, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between"
          >
            {article}

            <a
              href="#"
              data-id={index}
              onClick={(e) => {
                onDeleteArticle(e, index);
              }}
            >
              Elimina
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
