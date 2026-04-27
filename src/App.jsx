import { useState } from "react";
import "./App.css";
import { Button } from "./components/Button";

function App() {
  const [color, setColor] = useState("olive");
  const Colors = [
    { title: "Red", colorName: "red", textColor: "white" },
    { title: "Green", colorName: "green", textColor: "white" },
    { title: "Blue", colorName: "blue", textColor: "white" },
    { title: "Olive", colorName: "olive", textColor: "white" },
    { title: "Grey", colorName: "grey", textColor: "white" },
    { title: "Yellow", colorName: "yellow", textColor: "black" },
    { title: "Pink", colorName: "pink", textColor: "black" },
    { title: "Purple", colorName: "purple", textColor: "black" },
    { title: "Lavend", colorName: "lavender", textColor: "black" },
    { title: "White", colorName: "white", textColor: "black" },
    { title: "Black", colorName: "black", textColor: "white" },
  ];
  return (
    <div className="w-full h-screen" style={{ backgroundColor: color }}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-3">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-xl">
          {Colors.map((color, key) => {
            return (
              <>
                <Button
                  title={color.title}
                  colorName={color.colorName}
                  setColor={setColor}
                  textColor={color.textColor}
                  key={key}
                />
              </>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
