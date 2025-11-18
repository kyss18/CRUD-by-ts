import add_row from "./add_row.js";
import { IData } from "./interface";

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

        const content_user=document.querySelector('.content') as HTMLTextAreaElement;
        const id_:number=getRandomInt(10000,99999);
        const rawResponse = await fetch("http://localhost:8000/posts", {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({id:id_ ,title:title.value,content:content_user.value})
  });
    const res: IData = await rawResponse.json();
  add_row(res);
  title.value="";
        content_user.value="";
   const toast=document.querySelector(".toast")
        const t=new bootstrap.Toast(toast)
        t.show();
        // Delete_row();
        // Edit_row();
 })
}
export async function Action_edit(data_old:HTMLButtonElement){
        // const data=await fetch(`http://localhost:8000/posts/${edit_row.getAttribute("data-edit-id")}`);
        // const result:IData=await data.json();
         const title=document.getElementById("exampleFormControlInput") as HTMLInputElement;
         const content=document.getElementById("exampleFormControlTextarea") as HTMLInputElement;
        const convert_value=Number(data_old.getAttribute("data-edit-id"));
         const change:IData={
                id:convert_value,
                title:title.value,
                content:content.value
         }
          await fetch(`http://localhost:8000/posts/${change.id}`, {
                            method: 'PUT',
                            headers: {
                                'Accept': 'application/json',
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(change)
                        });
        const row = data_old.closest('tr')! ;
 	      row.remove();
          add_row(change);
}
export async function Click_btn_edit (btn_edit:HTMLButtonElement){
         const data=await fetch(`http://localhost:8000/posts/${btn_edit.getAttribute("data-edit-id")}`);
         const result:IData=await data.json();
         const title=document.getElementById("exampleFormControlInput") as HTMLInputElement;
         const content=document.getElementById("exampleFormControlTextarea") as HTMLInputElement;
         title.value=result.title;
         content.value=result.content;

}