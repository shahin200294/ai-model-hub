import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ModelCard = ({model, cards, setCards}) => {
     const [isSudscribed, setIsSubscribed] = useState(false);
    const hendleSubsScription = () =>{
        setIsSubscribed(true);
        
        const isFound = cards.find(item =>item.id===model.id)
        if(isFound){
          toast.error("Item already added in cart");
          return
        }

        setCards([...cards, model])
        toast.success("Item added to cart")
    }

    return (
        <div>
            <div className="shadow-lg rounded-lg border overflow-hidden border-zinc-200">
              <div className="flex justify-center items-center h-56 bg-zinc-200">
                <img className="h-40 w-40 object-contain" src={model.image}/>
              </div>
              <div className="p-4 space-y-3">
                <h2 className="font-bold text-2xl">{model.title}</h2>
                <p>{model.description}</p>
                 <div className="font-semibold text-2xl">${model.price}/month</div>
              <button onClick={hendleSubsScription} className="btn w-full rounded-lg bg-red-500 text-white mt-5">{isSudscribed ? "Subscribed" : "Subscribed Now"}</button>
              </div>
             
             </div>
        </div>
    );
};

export default ModelCard;