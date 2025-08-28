"use client";
import { useEffect, useState } from "react";
import Cell from "./components/Cell";
import { motion } from "framer-motion";

const winingCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export default function Home() {
  const [cells, setCells] = useState(["", "", "", "", "", "", "", "", ""]);
  const [go, setGo] = useState("circle");
  const [winner, setWinner] = useState("");

  useEffect(() => {
    winingCombos.forEach((combo) => {
      const circleWins = combo.every((cell) => cells[cell] === "circle");
      const crossWins = combo.every((cell) => cells[cell] === "cross");
      if (circleWins) {
        setWinner("⭕ Circle Wins!");
         setTimeout(()=>{
            window.location.reload();
          },1000)
      } else if (crossWins) {
        setWinner("❌ Cross Wins!");
         setTimeout(()=>{
            window.location.reload();
          },1000)
      }
    });
  }, [cells, winner]);


  useEffect(() => {
    if (cells.every((cell) => cell !== "" && !winner)) {
      setWinner("🤝 Draw!");
          setTimeout(()=>{
            window.location.reload();
          },1000)
      
    
    
     
    }
  }, [cells, winner]);

  return (
    <main>
      {/* الفائز */}
      <motion.div
        className="winner"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {winner}
      </motion.div>

      {/* لوحة اللعبة */}
      <motion.div
        className="gameboard"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {cells.map((cell, index) => (
          <Cell
            id={index}
            go={go}
            setGo={setGo}
            cells={cells}
            setCells={setCells}
            cell={cell}
            winner={winner}
            key={index}
          />
        ))}
      </motion.div>

      {/* الدور الحالي */}
      {!winner && (
        <motion.div
          className="turn"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          🎮 It’s <span>{go.toUpperCase()}</span> Turn!
        </motion.div>
      )}
    </main>
  );
}
