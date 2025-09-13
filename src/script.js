import { Visitor } from './classVisitor.js';

var visitor = new Visitor(document.querySelector(".flow"));

document.addEventListener('DOMContentLoaded',()=>{

  document.addEventListener('click', async (event) => {
    const btn = event.target.closest('.cta-1-dark');
    if (btn) {
      console.log("Bouton cliqué :", btn.classList);
      activeBtn(btn);
      if (btn.textContent.includes("Copier") || btn.textContent.includes("Copié")) {
        copierToClipboard(btn);
      }
    }
    if(btn.classList.contains("modify")){
      var id = btn.parentElement.parentElement.querySelector("input[type='hidden']").value;
      visitor.getCodebyId(id);

    }if(btn.textContent.includes("Ajouter")){
      visitor.modifyOrCreateCode();
    }
    if(btn.classList.contains("delete")){
      var id = btn.parentElement.parentElement.querySelector("input[type='hidden']").value;
      visitor.deleteCode(id);

    }
  }); 



  function makeRadioBtn(container) {

  const btnList = container.querySelectorAll('button');

  btnList.forEach(btn => {
    btn.addEventListener("click", function() {

      btnList.forEach(b=>{
        b.classList.remove("active");
      })

      btn.classList.add("active");
      
    });
  });
}

  makeRadioBtn(document.querySelector('.langage-choose'));



});



function activeBtn(btn) {
    btn.classList.toggle("active");
}

function copierToClipboard(btn) {
    var text = btn.parentElement.querySelector(".code").value;
    navigator.clipboard.writeText(text).then(function () {
        btn.classList.add("active");
        btn.innerHTML = `Copié <i class='fa-solid fa-check'></i>`;
        console.log("copié");
    }, function (err) {
        console.error('Erreur lors de la copie dans le presse-papiers: ', err);
    });
}


  