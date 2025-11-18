
import add_row from "./add_row.js";
import Event_click from "./event.js";
import { IData } from "./interface";


const get_API=async ()=>{
    const data=await fetch('http://localhost:8000/blogs');
    const result:IData[]= await data.json();
    result.forEach(element =>{
        add_row(element);
        
    })
    
    Event_click();
    
   
}
// const btn=document.querySelectorAll(".delete_row");
//     btn.forEach(element =>{
//         alert("hi");
//     })
get_API();

// const btn_create=document.querySelector(".btn_create") as HTMLButtonElement;
//  btn_create.addEventListener("click",()=>{
//         alert("hi");
//  })


