
let notes=[];


async function loadnotes(){
    const token = localStorage.getItem("token");
    try{
        const res=await axios.get("http://localhost:3000/notes",{
                headers: { token: token } 
        })
        console.log(res.data.notes);
        notes = res.data.notes.map(item => item.notes);
    }
    catch(err){
        console.error(err);
        alert("error in adding notes");
    }
}


async function signup(){
    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;


    try{
        const res = await axios.post("http://localhost:3000/signup",{
            username:username,
            password:password
        })

        alert(res.data.message);
    }
    catch(err){
         if (err.response && err.response.data && err.response.data.message) {
      alert(err.response.data.message); 
    } else {
      alert("Something went wrong");
    }
    console.error(err);
    }
}


async function signin(){
    const username=document.querySelector("#username").value;
    const password=document.querySelector("#password").value;

    try{
        const res=await axios.post("http://localhost:3000/signin",{
             username:username,
            password:password
        })
        localStorage.setItem("token",res.data.token)
    }
     catch(err){
        console.err(err);
        alert("Error in signing in")
    }

     const signContainer = document.querySelector(".sign-container");

     signContainer.innerHTML = "";
     await loadnotes();

     showNotes();
}

function loadmenu() {
    const container = document.querySelector(".sign-container");

    const signDiv = document.createElement("div");
    signDiv.classList.add("sign");

    const usernameInput = document.createElement("input");
    usernameInput.type = "text";
    usernameInput.id = "username";
    usernameInput.placeholder = "Enter username";

    const passwordInput = document.createElement("input");
    passwordInput.type = "password";
    passwordInput.id = "password";
    passwordInput.placeholder = "Enter password";

    const signupBtn = document.createElement("button");
    signupBtn.classList.add("btn");
    signupBtn.textContent = "signup";
    signupBtn.setAttribute("onclick", "signup()");

    const signinBtn = document.createElement("button");
    signinBtn.classList.add("btn");
    signinBtn.textContent = "signin";
    signinBtn.setAttribute("onclick", "signin()");

    signDiv.appendChild(usernameInput);
    signDiv.appendChild(passwordInput);
    signDiv.appendChild(signupBtn);
    signDiv.appendChild(signinBtn);

    container.appendChild(signDiv);
}

async function deleteNote(index) {
    const token = localStorage.getItem("token"); // get token

    try {
        const res = await axios.delete(`http://localhost:3000/delete/${index}`, {
            headers: { token: token }
        });


        // Optionally, fetch the updated notes list from backend
       await loadnotes();
        showNotes(); // re-render UI
    } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Error deleting note");
    }
}


async function addNote(){
    const note=document.querySelector("#new-note").value;
    if(note===''){
        alert("add the note");
        return;
    }
     const token = localStorage.getItem("token");
    try{
        const res = await axios.post(
            "http://localhost:3000/addnotes",
            { note: note }, 
            {
                headers: { token: token } 
            }
        );
    }
    catch(err){
        console.error(err);
        alert("error in adding notes");
    }

    const signContainer = document.querySelector(".sign-container");

     signContainer.innerHTML = "";

    await loadnotes();

    showNotes();
}

function logout(){
    localStorage.removeItem("token");
    notes=[];
    const signContainer = document.querySelector(".sign-container");

     signContainer.innerHTML = "";
    loadmenu();
}


function showNotes() {
    // Get parent container
    const signContainer = document.querySelector(".sign-container");

    // Clear previous notes if any
    signContainer.innerHTML = "";

    // Create notes-container
    const notesContainer = document.createElement("div");
    notesContainer.classList.add("notes-container");

    // Loop through notes array
    notes.forEach((noteText, index) => {
        // Create note wrapper
        const noteDiv = document.createElement("div");
        noteDiv.classList.add("note");
        noteDiv.setAttribute("data-id", index);

        // Create description div
        const descDiv = document.createElement("div");
        descDiv.classList.add("desc");
        descDiv.textContent = noteText;

        // Create delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("btn");
        deleteBtn.textContent = "delete";
        deleteBtn.setAttribute("onclick", `deleteNote(${index})`);

        // Append desc and button into noteDiv
        noteDiv.appendChild(descDiv);
        noteDiv.appendChild(deleteBtn);

        // Append noteDiv into notesContainer
        notesContainer.appendChild(noteDiv);
    });

    // Input for new note
    const inputNote = document.createElement("input");
    inputNote.type = "text";
    inputNote.id = "new-note";
    inputNote.placeholder = "Enter a note...";
    inputNote.style.marginRight = "10px";
    inputNote.style.padding = "5px";
    inputNote.style.width = "60%";
    inputNote.style.border = "1px solid #ccc";
    inputNote.style.borderRadius = "5px";

    // Add Note button
    const addBtn = document.createElement("button");
    addBtn.classList.add("btn");
    addBtn.textContent = "Add";
    addBtn.setAttribute("onclick", "addNote()");

    // Wrapper for input + Add button
    const addWrapper = document.createElement("div");
    addWrapper.style.marginTop = "15px";
    addWrapper.appendChild(inputNote);
    addWrapper.appendChild(addBtn);

    notesContainer.appendChild(addWrapper);

    // ✅ Logout button at the end
    const logoutBtn = document.createElement("button");
    logoutBtn.classList.add("btn");
    logoutBtn.textContent = "Logout";
    logoutBtn.style.marginTop = "15px";
    logoutBtn.setAttribute("onclick", "logout()");

    notesContainer.appendChild(logoutBtn);

    // Append notesContainer into signContainer
    signContainer.appendChild(notesContainer);
}



loadmenu();