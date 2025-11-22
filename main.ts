import omzk from "./index.ts";

console.log(omzk.id(10))
console.log(omzk.text(10, {
    slash: "-",
    slashNumber: 1
}))



interface DFdata {
    [key: string]: any[];
}

const data = {
  "calories": [420, 380, 56, 70],
  "duration": [50, 40, 45, 60]
}

function dataFrame(data:DFdata) {
  //console.log(data)
  const [rows, columns] = [Object.keys(data), Object.values(data)]
  const df: { row: string; column: number[]; }[] = []

  if (rows.length === 2) {
    const [colOne, colTwo] = columns

    if (colOne.length === colTwo.length) {
      rows.flatMap((row, i) => {
        df.push({
          row,
          column: columns[i]
        })
      }) 

      return df
    }
  }

}



console.log(dataFrame(data))