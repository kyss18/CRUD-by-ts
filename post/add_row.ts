import Delete_row from "./delete_row.js";
import { Action_edit, Click_btn_edit } from "./event.js";
import { IData } from "./interface";
declare const bootstrap: any;
export default  function add_row(data:IData){
    const tbody=document.querySelector("#tableBlog tbody") as HTMLTableSectionElement
    const tr=document.createElement("tr") as HTMLTableRowElement;
    tr.innerHTML +=`
                        <td> ${data.id}</td>
                        <td>${data.title}</td>
                        <td>${data.content}</td>
                        <td>
                            <button type="button" class="btn edit_row btn-warning" data-bs-target="#staticBackdrop" 
                            data-bs-toggle="modal" data-edit-id=${data.id} >Edit
                            </button>
                            <button class="btn delete_row btn-danger "  data-id=${data.id}>Delete</button>
                            
                        </td>
    `
    tbody.appendChild(tr);
    //Delete_row();
    const delete_row=document.querySelector(`[data-id="${data.id}"]`) as HTMLButtonElement;
        //Delete_row(delete_row as HTMLButtonElement);
        delete_row.addEventListener("click",()=>{
            Delete_row(delete_row);
        })
        // const edit_row=tr.querySelector(`[data-edit-id="${data.id}"]`) as HTMLButtonElement;
        
        // edit_row.addEventListener("click",()=>{
        //    Action_edit(edit_row);
        // })
        const edit_btn=document.querySelector(`[data-edit-id="${data.id}"]`) as HTMLButtonElement;
            edit_btn.addEventListener("click",()=>{
                Click_btn_edit(edit_btn);
        const save_change=document.querySelector(".save_change") as HTMLButtonElement;
             save_change.onclick=()=>{
                Action_edit(edit_btn);
                    const toast=document.querySelector("#liveToastChange")
        const t=new bootstrap.Toast(toast)
        t.show();
               // alert(edit_btn.getAttribute("data-edit-id"))

             }
//              const modalEl = document.getElementById("staticBackdrop");
// const modal = new bootstrap.Modal(modalEl);
// modal.hide();

            })
       
    
}