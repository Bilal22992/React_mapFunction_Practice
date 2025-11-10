import React from "react";
import Card from "./Card";
import emojipedia from "../emojipedia";


function createCard(data)
{
  return(
<Card
emoji={data.emoji}
        key={data.id}
        name={data.name}
        meaning={data.meaning}

/>
  )
}

function App() {
  return (
    <div>
      <h1>
        <span>Emojipedia</span>
      </h1>

      <dl className="dictionary">
        
        {emojipedia.map(createCard)
        
        
        }
        
       
       
      
      </dl>
    </div>
  );
}

export default App;
