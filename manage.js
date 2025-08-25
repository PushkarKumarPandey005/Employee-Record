const submitBtn = document.getElementById('submit');
const tBody     = document.getElementById('tbody');

submitBtn.addEventListener("click", function (extract){
   extract.preventDefault();
   console.log(extract);
   //Get Value from Input.

      const name       =  document.getElementById("name").value;
      const em_ids     =  document.getElementById("em_id").value;
      const department =  document.getElementById("depart").value;
      const experience =  document.getElementById("exper").value;
      const email_id   =  document.getElementById("email").value;
      const mob_number  = document.getElementById("mob_num").value;

    // Determine the Role based on experience.

    let role = ""

    if(experience >= 5)
    {
        role = "Senior";
    }

    else{
        role = "Junior";
    }

    //Greate a New Row and inser dynimacally inside <tBody>.

     const newRow = document.createElement("tr");

     newRow.innerHTML = `
        
         <td>${name}</td>
         <td>${em_ids}</td>
         <td>${department}</td>
         <td>${experience}</td>
         <td>${email_id}</td>
         <td>${mob_number}</td>
         <td>${role}</td>

         <td>
          <button onclick="deleteRow(this)"
          style="background-color:red;
          color:white;
          border:none;
          padding:5px 10px;
          cursor:pointer;">Delete</button>
         </td>
     `;
     tBody.appendChild(newRow);

     //Clear Inputs 

     document.querySelectoAll("input").forEach((input)=>
      {
        input.value = " ";

      }
     
    );
       document.getElementById("depart").value = "Select Department";
}); 

function deleteRow(button){
    const row = button.parentElement.parentElement;
    row.remove();
}