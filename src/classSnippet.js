export class Snippet {
    constructor(id, title, langage, code, explanation) {
        this.id = id;
        this.title = title;
        this.langage = langage;
        this.code = code;
        this.explanation = explanation;
    }

    getDiv() {
        var box = document.createElement("div");
        box.classList.add("box");

        var inputId = document.createElement("input");
        inputId.type = "hidden";
        inputId.value = this.id;

        var header = document.createElement("div");
        header.classList.add("header");

        var h2 = document.createElement("h2");
        h2.classList.add("lil-title");
        h2.textContent = this.title;

        var img = document.createElement("img");
        img.src = "icon/" + this.langage + ".svg";
        img.classList.add("lil-icon");

        var hr = document.createElement("hr");

        var code = document.createElement("textarea");
        code.classList.add("code");
        code.textContent = this.code;

        var p = document.createElement("p");
        p.textContent = this.explanation;

        var divBoxCta = document.createElement("div");
        divBoxCta.classList.add("box-cta","flex");


        var btnDelete = document.createElement("button");
        btnDelete.classList.add("cta-1-dark", "active", "delete");
        btnDelete.innerHTML = "<i class='fa-solid fa-trash'></i>";

        var btn = document.createElement("button");
        btn.classList.add("cta-1-dark", "active");
        btn.textContent = "Copier";

        var btnModify = document.createElement("button");
        btnModify.classList.add("cta-1-dark", "active", "modify");
        btnModify.innerHTML = "<i class='fa-solid fa-pen'></i>";

        header.appendChild(h2);
        header.appendChild(img);

        divBoxCta.appendChild(btnDelete);
        divBoxCta.appendChild(btn);
        divBoxCta.appendChild(btnModify);

        box.appendChild(inputId);
        box.appendChild(header);
        box.appendChild(hr);
        box.appendChild(code);
        box.appendChild(p);
        box.appendChild(divBoxCta);
        

        return box;
    }
}
