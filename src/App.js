import logo from "./logo.svg";
import "./App.css";
import FirstComponent from "./components/FirstComponent";
import TemplateExpression from "./components/TemplateExpression";
import MyComponent from "./components/MyComponent";
import Event from "./components/Event";
import Challenge from "./components/Challenge";

function App() {
  return (
    <div className="App">
      <h1>Fundamentos do React</h1>

      {/* Imagem adicionada */}
      <img src="/react-image.png" alt="Logo React" className="minha-imagem" />
      <h1 className="titulo">Bem-vindo ao meu primeiro app React!</h1>

      <FirstComponent />
      <TemplateExpression />
      <MyComponent />
      <Event />
       <Challenge />
    </div>
  );
}

export default App;
