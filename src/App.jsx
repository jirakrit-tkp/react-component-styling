import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";


function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button buttonClass = "primary"/>
        <Button buttonClass = "secondary"/>
        <Button buttonClass = "sub-secondary"/>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert case = "error"/>
        <Alert case = "warning"/>
        <Alert case = "info"/>
        <Alert case = "success"/>
      </div>
    </div>
  );
}

export default App;
