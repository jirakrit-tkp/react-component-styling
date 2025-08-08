import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";
import successIcon from "./assets/successIcon.svg";
import infoAlertIcon from "./assets/infoAlertIcon.svg";
import alertIcon from "./assets/alertIcon.svg";
import errorIcon from "./assets/errorIcon.svg";


function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button text = "Primary" color = "#074EE8"/>
        <Button text = "Secondary" color = "#07A4E8"/>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert icon={errorIcon} text="This is error alert box" color="#F9C8C8"/>
        <Alert icon={alertIcon} text="This is warning alert box" color="#F9D9C8"/>
        <Alert icon={infoAlertIcon} text="This is info alert box" color="#F9EBC8"/>
        <Alert icon={successIcon} text="This is success alert box" color="#CEF7CD"/>
      </div>
    </div>
  );
}

export default App;
