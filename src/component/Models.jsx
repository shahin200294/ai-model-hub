import { use } from "react";
import ModelCard from "./ModelCard";

const Models = ({ modelsPromise, cards, setCards }) => {
  const models = use(modelsPromise);
  
 

  return (
    <div className="py-20 max-w-6xl mx-auto">
       <div className="text-center">
         <h2 className="text-5xl font-bold">Choose Your AI Model</h2>
        <p className="text-2xl">One subscription gives your acces to all frontier Ai model</p>
       </div>


        <div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
             {models.map((model, index) => 
              
             <ModelCard key={model.id} model={model} cards={cards} setCards={setCards}/>
      )}
      
          </div>
        </div>
    </div>
  );
};

export default Models;