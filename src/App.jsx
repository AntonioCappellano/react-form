import { useState } from "react";

export default function App() {
  const [currentArticles, setCurrentArticles] = useState([
    "articolo 1",
    "articolo 2",
    "articolo 3",
    "articolo 4",
  ]);
  const [inputTitle, setInputTitle] = useState("Inserisci titolo");

  function deleteArticle(e, indexArticle) {
    console.log(e.target);
    currentArticles.splice(indexArticle, 1);
    setCurrentArticles([...currentArticles]);
  }

  return (
    <>
      <div className="container">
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
                  deleteArticle(e, index);
                }}
              >
                Elimina
              </a>
            </li>
          ))}
        </ul>
        <form>
          <input
            type="text"
            value={inputTitle}
            onChange={(e) => {
              setInputTitle(e.target.value);
              console.log(inputTitle);
            }}
          ></input>
          <button
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();

              setCurrentArticles([...currentArticles, inputTitle]);

              console.log(currentArticles);
            }}
          >
            Aggiungi
          </button>
        </form>
      </div>
    </>
  );
}
