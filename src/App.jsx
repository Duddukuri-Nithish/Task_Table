import React, { useState } from 'react'
import Row from './components/Row';


function App() {
    const[friends,setfriends]=useState([
        { id:1, name: "balayya", age: 16, email: "balayya@gmail.com" },
        { id:2, name: "chiru", age: 26, email: "chiru@gmail.com" },
        { id:3, name: "abcd", age:36, email: "abcd@gmail.com" },
        { id:4, name: "xyz", age: 46, email: "xyz@gmail.com" },
    ])


    function deleteItem(id){
        let newArr=friends.filter((item)=>{
            if(item.id==id){
                return false;
            }
            return true;
        });
        setfriends(newArr);
       
    }


    let result=friends.map((item,ind)=>{
        return(
            <Row name={item.name} age={item.age} email={item.email} deleteItem={deleteItem} id={item.id} key={item.id}/>
        )
    });


  return (
    <div>
        <table border="1px">
            <tr>
                <th>name</th>
                <th>age</th>
                <th>email</th>
            </tr>
            {result}
        </table>
    </div>
  )
}


export default App