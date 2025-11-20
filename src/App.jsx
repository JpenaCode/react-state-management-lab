// src/App.jsx

import { useState } from "react";
import "./App.css";

const fighterList = [
  {
    id: 1,
    name: "Survivor",
    price: 12,
    strength: 6,
    agility: 4,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png",
  },
  {
    id: 2,
    name: "Scavenger",
    price: 10,
    strength: 5,
    agility: 5,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png",
  },
  {
    id: 3,
    name: "Shadow",
    price: 18,
    strength: 7,
    agility: 8,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png",
  },
  {
    id: 4,
    name: "Tracker",
    price: 14,
    strength: 7,
    agility: 6,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png",
  },
  {
    id: 5,
    name: "Sharpshooter",
    price: 20,
    strength: 6,
    agility: 8,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png",
  },
  {
    id: 6,
    name: "Medic",
    price: 15,
    strength: 5,
    agility: 7,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png",
  },
  {
    id: 7,
    name: "Engineer",
    price: 16,
    strength: 6,
    agility: 5,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png",
  },
  {
    id: 8,
    name: "Brawler",
    price: 11,
    strength: 8,
    agility: 3,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png",
  },
  {
    id: 9,
    name: "Infiltrator",
    price: 17,
    strength: 5,
    agility: 9,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png",
  },
  {
    id: 10,
    name: "Leader",
    price: 22,
    strength: 7,
    agility: 6,
    img: "https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png",
  },
];

const App = () => {
  const [team, setTeam] = useState([]);
  const [money, setMoney] = useState(100);
  const [zombieFighters, setZombieFighters] = useState(fighterList);

  let totalStrength = 0;
  let totalAgility = 0;

  team.forEach(fighter => {
  totalStrength += fighter.strength;
  totalAgility += fighter.agility;
  });

  //Add fighter 
  const addFighter = (fighter) => { // this will be the add fighter handler.
    if (money < fighter.price) { // if the user has less money than the cost of the fighter's price we return nothing, they can't buy the fighter
      return;
    };
    
    const newAddedTeam = team.map(fighter => fighter); 
    // i made a new variable called newAddTeam to distinguish the fact that this function will add/buy a fighter
    // team.map: with map we make a copy of the team array and can tell the app that we want to apply one action to every object in the new added team array
    // fighter => fighter : every object in the team array will have a variable of fighter and then we want it to return everyone of those fighters into the newAddedTeam array
    newAddedTeam.push(fighter); // now we push the fighter from above into the newAddedTeam array
    setTeam(newAddedTeam); // this makes setTeam state with the new added team 
    
    const newMoney = money - fighter.price; // we want to money to be less when the fighter is bought
    setMoney(newMoney); // this now sets the the setMoney state with the new money amount
    
    const fighterBought = zombieFighters.map(fighter => fighter); // just like with the newAddedTeam variable we want to make one for the fighters that are left over after the user adds/buys one
    const finalZombieFighters = []; // this is the array where fighters left over will go
    
    fighterBought.forEach(usersFighters => { // so now that we have a copy of the zombieFighters state we want to loop through each fighter and make sure the fighter the user bought is not in the available fighter array
      if (usersFighters.id !== fighter.id) { // in order to make sure the right fighter moves to the user's team array we use the fighter's id
        finalZombieFighters.push(usersFighters); // if it's not the fighter user bought we push it to the final array
      }
    });
    setZombieFighters(finalZombieFighters); // then we set the finalZombieFighters as the state of setZombieFighters
  };




 //Remove Fighter
  const removeFighter = (fighter) => { // just like the addFighter we declared the removeFighter variable and make fighter as the argument. we can use the same argument because the scopes are different
  const newRemovedTeam = team.map(fighter => fighter); // same as the newAddedTeam we make a copy of the current team array. we can return fighter too because it's within scope of removeFighter handler
  const updatedTeam = []; // this is the new array that holds the list of fighters with the fighter removed

  newRemovedTeam.forEach(usersFighters => { // same as before, we are going to loop the through and make sure the right fighters are removed
    if (usersFighters.id !== fighter.id) { // we check the id to make sure the right fighter is removed from the team
      updatedTeam.push(usersFighters); // and we then push the right fighters into the team array
    }
  });

  setTeam(updatedTeam); // set the setTeam state with the new array

  const newMoney = money + fighter.price; // when they sell the fighters the user gets money back
  setMoney(newMoney); // we set the state to the new amount

  const updatedForSale = zombieFighters.map(forSaleFighters => forSaleFighters); //now we want to move the sold/removed fighter back into the for sale list
  updatedForSale.push(fighter); // we push it back to the available fighter for sale
  setZombieFighters(updatedForSale); // the we set the current state with the updated list
};




  return (
    <section>
      <h2></h2>
      <ul>
        {zombieFighters.map(function(fighter) {
          return (
            <li key={fighter.id}>
              {fighter.id} <br />
              {fighter.name} <br />
              Price: {fighter.price} <br />
              Strength: {fighter.strength} <br />
              Agility: {fighter.agility} <br />
              <img src={fighter.img} alt={fighter.name} /> <br />
              <button onClick={() => addFighter(fighter)}>Add A Fighter</button>
            </li>
          );
        })}
      </ul>

      <h2>Team</h2>
      {team.length === 0 ? (
        <p></p>
      ) : (
        <ul>
          {team.map(function(fighter) {
            return (
              <li key={fighter.id}>
                {fighter.name} <br />
                Price: {fighter.price} <br />
                Strength: {fighter.strength} <br />
                Agility: {fighter.agility} <br />
                <img src={fighter.img} alt={fighter.name} /> <br />
                <button onClick={() => removeFighter(fighter)}>Remove</button>
              </li>
            );
          })}
        </ul>
      )}

      <h3>Total Strength: {totalStrength}</h3>
      <h3>Total Agility: {totalAgility}</h3>
      <h3>Money: {money}</h3>
    </section>
  );
}; 

export default App;

