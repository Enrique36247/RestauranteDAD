import { useState, useEffect } from "react";
import { getMenu } from "../services/api";
import "../styles/MenuList.css"

export default function MenuList() {
  const [menu, setMenu] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadMenu() {
      try {
        setIsLoading(true);
        const data = await getMenu();
        setMenu(data);
      } catch (e) {
        console.error("Error al cargar los menus", e);
      } finally {
        setIsLoading(false);
      }
    }
    loadMenu();
  }, []);
  console.log(menu);
  if (isLoading) return <p>Loading</p>;
  return (
    <>
      <div className="div-list">
        {menu.map((item) => (
          <div className="div-map">
            <img
              src={item.strMealThumb}
              alt="img"
              width="250px"
              height="250px"
            />
            <div className="div-text-list" key={item.idMeal}>
              <h3>{item.strMeal}</h3>
              <p>Category: SeaFood</p>
              <p>Price: 15$</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
