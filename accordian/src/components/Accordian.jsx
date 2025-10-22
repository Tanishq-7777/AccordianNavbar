import { useEffect, useState } from "react";
import faq from "../api/faq.json";
import { FAQ } from "./UI/FAQ";
export const Accordian = () => {
  const [data, setData] = useState([]);
  const [activeId, setActiveId] = useState("");
  useEffect(() => {
    setData(faq);
  }, []);
  const handleButton = (id) => {
    setActiveId((prev) => (prev === id ? false : id));
  };
  return (
    <>
      <h1>The Accordion</h1>
      <ul className="section-accordion">
        {data.map((curElem) => {
          return (
            <FAQ
              key={curElem.id}
              curData={curElem}
              isActive={activeId === curElem.id}
              onToggle={() => handleButton(curElem.id)}
            />
          );
        })}
      </ul>
    </>
  );
};
