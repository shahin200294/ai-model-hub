import React, { Suspense, useState } from "react";
import Banner from "./component/Banner";
import Footer from "./component/Footer";
import Models from "./component/Models";
import NavBar from "./component/NavBar";
import Cart from "./component/Cart";

const getModels = async () => {
  const res = await fetch("/Models.json");
  return res.json();
};

const modelsPromise = getModels();

function App() {
  const [activeTab, setActiveTab] = useState("Model");
   const [cards, setCards] = useState([])

  
  return (
    <>
      <NavBar />
      <Banner />

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent">
        {/* <input type="radio" name="my_tabs_1" className="tab" aria-label="Tab 1" /> */}
        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label="Models" 
        onClick={()=> setActiveTab("Model")}
        defaultChecked />
        <input type="radio" name="my_tabs_1" className="tab rounded-full w-40" aria-label={`carts (${cards.length})`} 
        onClick={()=> setActiveTab("Card")}
        />
      </div>

      <Suspense fallback={<h2>Loading models...</h2>}>
        { activeTab === "Model" && <Models modelsPromise={modelsPromise} cards={cards} setCards={setCards}/>}
      </Suspense>
      { activeTab === "Card" && <Cart cards={cards} setCards={setCards}/>}

      <Footer />
    </>
  );
}

export default App;