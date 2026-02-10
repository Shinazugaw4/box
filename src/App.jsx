import Header from "./components/Header.jsx";
import Content from "./components/Content.jsx";

function App() {
  const surname = "Nash Gutierrez";
  const subjectCode = "CPEITEL";

  return (
    <div className="app">
      <Header surname={surname} />
      <Content subjectCode={subjectCode} />
    </div>
  );
}

export default App;
