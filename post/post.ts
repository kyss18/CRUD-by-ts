import add_row from "./add_row.js";
import Event_click from "./event.js";
import { IData } from "./interface.js";

const get_API=async ()=>{
    const data=await fetch('http://localhost:8000/posts');
    const result:IData[]= await data.json();
   
//     const btn_create=document.querySelector(".btn_create") as HTMLButtonElement;
//  btn_create.addEventListener("click", ()=>{
//     alert("hi");
//  })
result.forEach(element =>{
    add_row(element);
})
    Event_click();
}

get_API();
