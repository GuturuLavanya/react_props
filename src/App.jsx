import React from "react"
import Greeting from "./components/Greetings"
let arr=[{id:1,name:"lavanya",role:"trainer",salary:40000},{id:2,name:"pavani",role:"developer",salary:50000},
  {id:3,name:"grishma",role:"developer",salary:50000},
{id:4,name:"teja",role:"trainer",salary:50000},
{id:5,name:"lakshmi",role:"developer",salary:40000},
{id:6,name:"sri",role:"software engineer",salary:30000},
{id:7,name:"anu",role:"engineer",salary:20000},
{id:8,name:"gowri",role:"developer",salary:40000},
{id:9,name:"siri",role:"trainer",salary:35000},
{id:10,name:"janu",role:"assiote enginner",salary:50000}
]
function App(){
  return(
    <div>
    {arr.map(each=>
      <React.Fragment key={each.id}>
        <h3>{each.name}</h3>
        <p>{each.role}</p>
        <p>{each.salary}</p>
      </React.Fragment>
    )}
    </div>
  )
}
export default App