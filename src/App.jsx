import { useState } from "react";
import Articles from "./components/Articles";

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
        <Articles
          currentArticles={currentArticles}
          onDeleteArticle={deleteArticle}
        />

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
