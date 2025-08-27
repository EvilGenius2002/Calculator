import { useState } from 'react'
import { Display } from './components/Display.jsx'
import { Button } from './components/Button.jsx'
import { History } from './components/History.jsx'

import './App.css'

function App() {
  const [firstNum, setFirstNum] = useState("");
  const [secondNum, setSecondNum] = useState("");
  const [operation, setOperation] = useState("");
  const [isResult, setIsResult] = useState(false);
  const [history, setHistory] = useState([]);

  const calcButtons = [7, 8, 9, '/', 4, 5, 6, '*', 1, 2, 3, '-', 0, '.', '=', '+'];

  function set(first, second, oper, res = false) {
    setFirstNum(first);
    setSecondNum(second);
    setOperation(oper);
    setIsResult(res);
  }

  function clear() {
    set("", "", "");
  }

  function changeNum(sym) {
    let newNum = "";
    let outNum = 1;

    if (!operation) {
      if (firstNum === "Error" || isResult) {
        setIsResult(false);
        newNum = "";
      } else {
        newNum = firstNum;
      }
      outNum = 1;
    } else {
      newNum = secondNum;
      outNum = 2;
    }

    if (sym === ".") {
      if (newNum.includes(".")) {
        return;
      } else if (newNum === "") {
        newNum = "0.";
      } else {
        newNum = newNum + ".";
      }
    } else {
      newNum = newNum + sym;
    }

    if (outNum === 1) {
      setFirstNum(newNum);
    } else {
      setSecondNum(newNum);
    }
  }

  function calculate(sym) {
    if (sym === "=") {
      sym = "";
    }

    if (firstNum === "Error" || secondNum === "-") {
      clear();
      return;
    } else if (operation && secondNum) {
      if (secondNum === "-" && (sym === "-" || sym === "+")) {
        setSecondNum("");
        return;
      }

      switch (operation) {
        case "/":
          if (secondNum === "0") {
            clear();
            setFirstNum("Error");
            return;
          } else {
            save(String(Number(firstNum) / Number(secondNum)));
            set(String(Number(firstNum) / Number(secondNum)), "", sym, true);
          }
          break;
        case "*":
          save(String(Number(firstNum) * Number(secondNum)));
          set(String(Number(firstNum) * Number(secondNum)), "", sym, true);
          break;
        case "-":
          save(String(Number(firstNum) - Number(secondNum)));
          set(String(Number(firstNum) - Number(secondNum)), "", sym, true);
          break;
        case "+":
          save(String(Number(firstNum) + Number(secondNum)));
          set(String(Number(firstNum) + Number(secondNum)), "", sym, true);
          break;
      }
    } else if (firstNum && operation === "") {
      setOperation(sym);
    } else if ((firstNum === "" || secondNum === "") && sym === "-") {
      changeNum(sym);
    }
  }

  function handleClick(symbol) {
    if (typeof symbol === "number" || symbol === ".") {
      changeNum(symbol);
    } else if (symbol === "C") {
      clear();
    } else {
      calculate(symbol);
    }
  }

  function save(number){
    console.log(history, number)
    setHistory([...history, {first: firstNum, second: secondNum, oper: operation, final: number}])
  }

  function upload(number){
    set(number, "", "", true)
  }

  function clearHistory(){
    setHistory([])
  }

  return (
    <div className="App">
      <div className="display-container">
        <Display firstNum={firstNum} secondNum={secondNum} operation={operation} />
        <Button symbol={"C"} click={handleClick} />
      </div>
      <div className="button-container">
        {calcButtons.map((button) => (
          <Button key={button} symbol={button} click={handleClick} />
        ))}
      </div>
      <History elements={history} upload={upload} clearHistory={clearHistory}/>
    </div>
  );
}

export default App;
