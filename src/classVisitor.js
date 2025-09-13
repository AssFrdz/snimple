import { Snippet } from './classSnippet.js';
import { Data } from './classData.js';

export class Visitor {
  dataAction;
    constructor(conteneur) {
        this.conteneur = conteneur;
        this.initialize();
       
    }

    async initialize() {
        await this.initializeData();
        this.listeCode = this.dataAction.data;
        console.log(this.listeCode);

        if (this.listeCode !== undefined) {
            this.displaySnippets();
        }
    }

    async initializeData(){
      this.dataAction = new Data();
      await this.dataAction.loadData();

      
    }

    displaySnippets() {
        this.listeCode.forEach(element=>{
          this.conteneur.appendChild(element.getDiv());
        });
    }

    refreshSnippets() {
      this.conteneur.innerHTML = "";

      this.listeCode.forEach(element => {
        this.conteneur.appendChild(element.getDiv());
      });
    }


    getCodebyId(id){
        var objet =  this.listeCode.find(snip => snip.id == id);
        console.log(objet);
        var boxModify = document.querySelector(".box.add");

        var title = boxModify.querySelector("input.lil-title");
        title.value=objet.title;

        var inputId = boxModify.querySelector("input[type='hidden']");
        inputId.value = id;

        var languageBoxes = boxModify.querySelectorAll(".langage-choose button");

        languageBoxes.forEach((btn) =>{
            if(btn.dataset.img === objet.langage){
              btn.classList.add("active");
             }
        }
          
          
        );

        var code = boxModify.querySelector(".middle .code");
        code.value=objet.code;

        var explanation = boxModify.querySelector(".middle .explain");
        explanation.value=objet.explanation;
        
        console.log("bien recu");

        boxModify.scrollIntoView({ behavior: 'smooth' });

        
    } 

    async modifyOrCreateCode(){

      var boxModify = document.querySelector(".box.add");

      var id = boxModify.querySelector("input[type='hidden']").value;
      if(!id){
        id = this.listeCode.length+1;
      }


      var title = boxModify.querySelector("input.lil-title").value;

      var languageBoxes = boxModify.querySelectorAll(".language-choose button");
      var language="";

        languageBoxes.forEach(btn=>{
          
          if(btn.classList.contains("active")){
              language = btn.dataset.img;
          }
          
        });

      var code = boxModify.querySelector(".middle .code").value;
        
      var explanation = boxModify.querySelector(".middle .explain").value;
        
      var newCode = new Snippet(id,title,language,code,explanation);

      var objet = this.listeCode.find(snip => snip.id == newCode.id);
      
      if(objet){
        Object.assign(objet, newCode);
        await this.dataAction.updateJson(this.listeCode);
        alert("Code enregistré ! ");
        this.refreshSnippets();
      } else if(this.listeCode[id]==null) {
        this.listeCode.push(newCode);
        alert("Code enregistré ! ");
        this.refreshSnippets();

      }else{
        alert("Erreur lors de l'ajout du code.");
      }

      boxModify.querySelector("input[type='hidden']").value = "";
      boxModify.querySelector(".middle .code").value = "";
      boxModify.querySelectorAll(".language-choose button").forEach(btn=>{
        btn.classList.remove("active");
      })
      boxModify.querySelector(".middle .explain").value="";
    }

   async deleteCode(id) {
  try {
    const exist = this.listeCode.find(snip => Number(snip.id) === Number(id));
    if (!exist) {
      alert(`Aucun snippet trouvé avec l'id ${id}`);
      return;
    }
    this.listeCode = this.listeCode.filter(piece => Number(piece.id) !== Number(id));

    await this.dataAction.updateJson(this.listeCode);

    this.refreshSnippets();

    alert(`Snippet ${id} supprimé avec succès !`);
  } catch (error) {
    console.error("Erreur lors de la suppression :", error);
    alert("Une erreur est survenue lors de la suppression du snippet. Vérifie la console.");
  }
}





}

