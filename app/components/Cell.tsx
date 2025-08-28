import React, { Dispatch, SetStateAction } from 'react'

type CellProps = {
  winner: string
  cell: string
  cells: string[]
  setCells:Dispatch<SetStateAction<string[]>>
  id:number
  go: string;
  setGo: Dispatch<SetStateAction<string>>
}
export default function Cell({ go, setGo, id, cells, setCells, cell, winner }: CellProps) {
  const handleClick = () => {
    if(winner){
      return
    }
    const nottaken = !cells[id]
    console.log("taken", nottaken);

    if(nottaken){
          if(go === "circle"){
      handleCellChange("circle")
      setGo("cross")
    }else if(go === "cross"){
      handleCellChange("cross")
        setGo("circle")
    }
    }
  }
      const handleCellChange = (cellToChange: string) => {
      const copyCells = [...cells]
      copyCells[id] = cellToChange
      setCells(copyCells)
    }

  return (
    <div className='square' onClick={handleClick} >
      <div className={cell}> {cell? (cell === "circle" ? "O" : "X") : ""} </div>
    </div>
  )
}
