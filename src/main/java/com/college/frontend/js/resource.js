
// LOAD SUBJECTS
if(document.getElementById("subjects")){
  let container = document.getElementById("subjects");

  for(let subject in data){
    container.innerHTML += `
      <div class="card" onclick="openSubject('${subject}')">
        ${subject}
      </div>
    `;
  }
}

// OPEN SUBJECT
function openSubject(sub){
  localStorage.setItem("subject", sub);
  window.location = "subject.html";
}



// SUBJECT PAGE
if(document.getElementById("title")){

  let subject = localStorage.getItem("subject");
  document.getElementById("title").innerText = subject;
  
  if(subject){
    document.getElementById("title").innerText = subject;
  }
  let notesDiv = document.getElementById("notes");
  let pyqDiv = document.getElementById("pyq");


  // LOAD DEFAULT DATA
  if ( subject && data[subject]){
    if(data[subject].notes){
      data[subject].notes.forEach(n => {
      notesDiv.innerHTML += `
        <div class="unit">
          <h3>${n.title}</h3>
          <a href="${n.link}" target="_blank">Open Notes</a>
        </div>
      `;
      });
   }
 

    if(data[subject].pyq && data[subject].pyq !== ""){
      pyqDiv.innerHTML += `
        <div class="unit">
          <h3>Previous Year Questions</h3>
          <a href="${data[subject].pyq}" target="_blank">Open PYQ</a>
        </div>
      `;
    }
  }  
        

    // pyqDiv.innerHTML += `
    //   <a href="${data[subject].pyq}" target="_blank">Open PYQ</a>
    // `;
  // }

   


  // LOAD USER UPLOADS
  let uploads = JSON.parse(localStorage.getItem("uploads")) || [];

  uploads.forEach(item => {

    if( subject && item.subject.toLowerCase() === subject.toLowerCase()){

      if(item.type.toLowerCase() === "notes"){
        notesDiv.innerHTML += `
          <div class="unit">
            <h3>${item.chapter}</h3>
            <a href="${item.link}" target="_blank">Open Notes</a>
          </div>
        `;
      }

      if(item.type.toLowerCase() === "pyq"){
        pyqDiv.innerHTML += `
          <div class="unit">
            <h3>${item.chapter}</h3>
            <a href="${item.link}" target="_blank">Open PYQ</a>
          </div>
        `;
      }

    }

  });
}

// SEARCH
function searchSubject(){
  let input = document.getElementById("search").value.toLowerCase();
  let cards = document.getElementsByClassName("card");

  for(let i=0;i<cards.length;i++){
    let text = cards[i].innerText.toLowerCase();
    cards[i].style.display = text.includes(input) ? "block" : "none";
  }
}
// BACK BUTTON
// function goBack() {
//   window.history.back();
// }

//upload button
function goToUpload() {
  window.location.href = "upload.html";
}

// UPLOAD
if(document.getElementById("form")){
  document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();
    console.log("Form submitted");
    

    let newData = {
      subject: document.getElementById("subject").value,
      chapter: document.getElementById("chapter").value,
      link: document.getElementById("link").value,
      type: document.getElementById("type").value
    };

    let uploads = JSON.parse(localStorage.getItem("uploads")) || [];
    uploads.push(newData);
    localStorage.setItem("uploads", JSON.stringify(uploads));
   

    alert("Uploaded!");
    document.getElementById("form").reset();
  });
}

