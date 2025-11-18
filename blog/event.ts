import add_row from "./add_row.js";
import Delete_row from "./delete_row.js";
import Edit_row from "./edit_row.js";
import { IData } from "./interface.js";
declare const bootstrap: any;
function getRandomInt(min:number, max:number):number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
export default function Event_click (){
    const btn_create=document.querySelector(".btn_create") as HTMLButtonElement;
 btn_create.addEventListener("click",async ()=>{
        const title=document.querySelector('.title') as HTMLInputElement;
        const author=document.querySelector('.author') as HTMLInputElement;
        const content_user=document.querySelector('.content') as HTMLTextAreaElement;
        
        const id_:number=getRandomInt(10000,99999);
        const rawResponse = await fetch("http://localhost:8000/blogs", {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({id:id_ ,title:title.value,author:author.value,content:content_user.value})
  });
    const res: IData = await rawResponse.json();
  add_row(res);
  title.value="";
        author.value="";
        content_user.value="";
   const toast=document.querySelector(".toast")
        const t=new bootstrap.Toast(toast)
        t.show();
        // Delete_row();
        // Edit_row();
 })
}