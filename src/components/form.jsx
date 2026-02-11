export default function Form({
  inputTitle,
  setInputTitle,
  currentArticles,
  setCurrentArticles,
}) {
  return (
    <form>
      <input
        type="text"
        value={inputTitle}
        onChange={(e) => {
          setInputTitle(e.target.value);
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
  );
}
