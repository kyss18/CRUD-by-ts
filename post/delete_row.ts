import { IData } from "./interface";

declare const bootstrap: any;

export default async function  Delete_row(delete_row : HTMLButtonElement){
            await fetch(`http://localhost:8000/posts/${delete_row.getAttribute("data-id")}`, {
    method: 'DELETE',
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
});
           const row = delete_row.closest('tr')! ;
 	      row.remove();

            const toast=document.querySelector("#liveToastDelete")
        const t=new bootstrap.Toast(toast)
        t.show();
        }
   