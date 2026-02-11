import { useState } from "react";
import Articles from "./components/Articles";
import Form from "./components/form";
export default function App() {
  const [currentArticles, setCurrentArticles] = useState([
    "articolo 1",
    "articolo 2",
    "articolo 3",
    "articolo 4",
  ]);
  const [inputTitle, setInputTitle] = useState("");

  function deleteArticle(e, indexArticle) {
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

        <Form
          inputTitle={inputTitle}
          setInputTitle={setInputTitle}
          currentArticles={currentArticles}
          setCurrentArticles={setCurrentArticles}
        />
      </div>
    </>
  );
}
