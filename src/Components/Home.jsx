import CardPizzas from "./CardPizzas";
import Header from "./Header";
import { useState } from "react";
import { pizzas as pizzasData } from "../pizzas";

const Home = () => {
  const [pizzas, setPizzas] = useState(pizzasData);
  console.log(pizzas);
  return (
    <>
      <Header />
      <div className="flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 mt-12 px-6">
          {pizzas.map((pizza) => (
            <CardPizzas
              key={pizza.id}
              name={pizza.name}
              price={pizza.price}
              ingredients={pizza.ingredients}
              img={pizza.img}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
