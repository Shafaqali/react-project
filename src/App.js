
import './App.css';
import { useState } from 'react';

function App() {
  const [num, setNum] = useState(0);
  // let num = 0;
  function increasing(){

    console.log("clicked increasing", num);
    setNum(num + 1);
    
  }
  function descreasing(){
    console.log("clicked descreasing", num);
    
    setNum(num - 1);
    
  }
  return (
    <div class="App"> 
      <div class='container'>
        <h1>My Second React App</h1>
        <p class="h3">counter: {num}</p> <button class="btn btn-success" onClick={() => setNum(0)}>Reset</button>
      <div class='btn-group'>
        <button class="btn btn-primary" onClick={increasing}>+</button>
      
      <button class="btn btn-danger" onClick={descreasing}>-</button>
      </div>
      </div>
    </div>
  );
}

export default App;
