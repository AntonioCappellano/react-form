export default function App() {
  const articles = ["articolo 1", "articolo 2", "articolo 3", "articolo 4"];
  return (
    <>
      <div className="container">
        <h1>Articoli</h1>
        <ul className="list-group">
          {articles.map((article, index) => (
            <li key={index}>{article}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
