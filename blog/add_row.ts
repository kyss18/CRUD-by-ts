import Delete_row from "./delete_row.js";
import Edit_row from "./edit_row.js";
import { IData } from "./interface";

export default  function add_row(data:IData){
    const tbody=document.querySelector("#tableBlog tbody") as HTMLTableSectionElement
    const tr=document.createElement("tr") as HTMLTableRowElement;
    tr.innerHTML +=`
                        <td> ${data.id}</td>
                        <td>${data.title}</td>
                        <td>${data.author}</td>
                        <td>${data.content}</td>
                        <td>
                            <button class="btn edit_row btn-warning" data-edit-id=${data.id} >Edit</button>
                            <button class="btn delete_row btn-danger " data-id=${data.id}>Delete</button>
                        </td>
    `
    tbody.appendChild(tr);
    //Delete_row();
    const delete_row=tr.querySelector(`[data-id="${data.id}"]`) as HTMLButtonElement;
        //Delete_row(delete_row as HTMLButtonElement);
        delete_row.addEventListener("click",()=>{
            Delete_row(delete_row as HTMLButtonElement);
        })
        const edit_row=tr.querySelector(`[data-edit-id="${data.id}"]`) as HTMLButtonElement;
        //Delete_row(delete_row as HTMLButtonElement);
        edit_row.addEventListener("click",()=>{
            Edit_row(edit_row as HTMLButtonElement);
        })
        
    
}