import logo from './logo.svg';
import './App.css';
import WinBox from "./components/WinBox.js";
import WinButton from "./components/WinButton.js";

function App() {
  return (
    <div className="App">
      <div className="App-header">
        <WinBox style={{width: 500, height: 500}}>
          A little box.
        </WinBox>
        <WinBox title="WITH A TITLE">
          Another one. Lorum ipsum dofus lol.
        </WinBox>
        <WinButton>Click me!</WinButton>
      </div>
    </div>
  );
}

export default App;
