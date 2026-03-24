let data;
let taille =['grand','moyen','petit','geant','flou']
let couleur =['orange','blanc','bordeau',]

function preload() {
  data = loadJSON("data.json");
}



function setup(){
   let sms = data.corpus.sms;
	sms = shuffle(sms); //la fonction suffle mélange une liste
	let smsListe = data.corpus.sms;
    let nbrsms = smsListe.length;
  console.log('nombre de sms : '+nbrsms); // affiche le nombre de sms 
  console.log(random(smsListe).cont); //affiche le premier sms
     

  for (let i = 0; i < smsListe.length; i++) {
    let smsData = smsListe[i];
    let texte = smsData.cont;
    if(typeof texte == 'object'){
    texte = texte.__text;
   }
   let p = createP(texte);
   p. addClass(random(taille))
   p. addClass(random(couleur))

   

    
  }
  }

