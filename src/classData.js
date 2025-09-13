import { Snippet } from "./classSnippet.js";

export class Data {

    constructor() {
        this.data = [];
        this.loadData();
    }

    async loadData() {
        try {
            const response = await fetch('/api/data');
            const data = await response.json();
            
            this.data = data.map(snip => new Snippet(
                snip.id,
                snip.title,
                snip.langage,
                snip.code,
                snip.explanation
            ));
            console.log("Données chargées avec succès :", this.data);
        } catch (error) {
            console.error('Erreur lors du chargement des données:', error);
        }
    }

   async updateJson(tab) {
    try {
        const cleanData = tab.map(snip => ({
            id: snip.id,
            title: snip.title,
            langage: snip.langage,
            code: snip.code,
            explanation: snip.explanation
        }));

        const response = await fetch('/api/data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cleanData)
        });

        console.log(await response.text());
    } catch (error) {
        console.error("Erreur lors de l'écriture dans JSON:", error);
    }
}
}
