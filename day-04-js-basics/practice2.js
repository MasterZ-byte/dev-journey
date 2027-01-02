let problem1 = {
    id: 1,
    title: `Best time to buy and Sell stock`,
    difficulty: "Easy",
    solvedAlone: true
}

let probelm2 ={
    id:2,
    title: `longest substring without repeating characters`,
    difficulty: 'Medium',
    solvedAlone: true 
}

let problem3 = {
    id:3,
    title: `longest repeating character replacement`,
    difficulty: "Medium",
    solvedAlone: false
}

const problem=[ problem1,probelm2,problem3 ]

let formatProblem = ({id,title,difficulty,solvedAlone}) => `[${difficulty}] ${id}. ${title} - Solved alone: ${solvedAlone}`

function countSolved(problems){
    let count=0
    for(const p of problems){
        if(p.solvedAlone === true) count++
    }
    return count
}

console.log(countSolved(problem))
console.log(formatProblem(problem1))