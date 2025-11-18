import add_row from "./add_row.js";
import Delete_row from "./delete_row.js";
import Event_click from "./event.js";
import { IData } from "./interface";

declare const bootstrap: any;

export default async function Edit_row(edit_row:HTMLButtonElement){
        const body=document.querySelector("body");
        const div=document.createElement("div");
        const id=edit_row.getAttribute('data-edit-id');
        const data=await fetch(`http://localhost:8000/blogs/${id}`);
            const result:IData=await data.json();
            
        div.innerHTML+= `
            <div class="modal" id="modalUpdateBlog" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Update Blog</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <label for="exampleFormControlInput1" class="form-label ">Title</label>
                                    <input type="email" data-save-title="${id}"  value="${result.title}" class="form-control title_update" id="exampleFormControlInput1" placeholder="Title">
                                    <label for="exampleFormControlInput1" class="form-label">Author</label>
                                    <input type="email" data-save-author="${id}"  class="form-control author_update" value="${result.author}" id="exampleFormControlInput1" placeholder="Author">
                                    <label for="exampleFormControlTextarea1" class="form-label">Content</label>
                                    <textarea  data-save-content="${id}"  class="form-control content_update" id="exampleFormControlTextarea1" rows="3">${result.content}</textarea>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary save_update" data-edit-id="${id}" data-bs-dismiss="modal">Save changes</button>
      </div>
    </div>
  </div>
</div>
        `
        document.body.appendChild(div);
          const modal = div.querySelector(".modal") as HTMLElement;
            const bsModal = new bootstrap.Modal(modal);
            bsModal.show();
            
            const save_update=div.querySelector(`[data-edit-id="${id}"]`) as HTMLButtonElement
                save_update.addEventListener("click",async()=>{
                    const title_update=div.querySelector(".title_update") as HTMLInputElement;
                    const author_update=div.querySelector(".author_update") as HTMLInputElement;
                    const content_update=div.querySelector(".content_update") as HTMLTextAreaElement;
                    const blog:IData={
                        id:result.id,
                        title: title_update.value,
                        author:author_update.value,
                        content:content_update.value
                    }
                        await fetch(`http://localhost:8000/blogs/${result.id}`, {
                            method: 'PUT',
                            headers: {
                                'Accept': 'application/json',
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(blog)
                        });
                        //Delete_row(edit_row);
                        const row = edit_row.closest('tr')! ;
 	                    row.remove();
                         add_row(blog);
                        //alert("hi");
                           
                })
        
        
    
    
}