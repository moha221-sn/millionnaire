// ==========================================
// 155 QUESTIONS (EXTRAIT COMPLET)
// ==========================================
const DB = [
    { q: "Quelle est la capitale de l'Australie ?", o: ["Sydney", "Melbourne", "Canberra", "Perth"], r: 2 },
    { q: "En quelle année a eu lieu la Révolution Française ?", o: ["1789", "1792", "1804", "1776"], r: 0 },
    { q: "Quel est le plus long fleuve du monde ?", o: ["Le Nil", "L'Amazone", "Le Mississippi", "Le Yangtsé"], r: 1 },
    { q: "Qui a peint la Joconde ?", o: ["Van Gogh", "Michel-Ange", "Léonard de Vinci", "Picasso"], r: 2 },
    { q: "Quelle planète est la plus proche du Soleil ?", o: ["Vénus", "Mars", "Mercure", "La Terre"], r: 2 },
    { q: "Combien d'os possède un humain adulte ?", o: ["186", "206", "226", "246"], r: 1 },
    { q: "Quelle est la capitale du Japon ?", o: ["Kyoto", "Osaka", "Tokyo", "Hiroshima"], r: 2 },
    { q: "Quel gaz les plantes absorbent-elles ?", o: ["Oxygène", "Azote", "CO2", "Hydrogène"], r: 2 },
    { q: "Qui a écrit 'Les Misérables' ?", o: ["Zola", "Hugo", "Flaubert", "Molière"], r: 1 },
    { q: "Quel pays a remporté la Coupe du Monde 2018 ?", o: ["Brésil", "Allemagne", "France", "Croatie"], r: 2 },
    { q: "Quelle est la monnaie du Japon ?", o: ["Yuan", "Yen", "Won", "Dollar"], r: 1 },
    { q: "Quel est l'animal le plus rapide au sol ?", o: ["Lion", "Guépard", "Gazelle", "Zèbre"], r: 1 },
    { q: "Quel océan sépare l'Europe de l'Amérique ?", o: ["Indien", "Pacifique", "Atlantique", "Arctique"], r: 2 },
    { q: "Qui a découvert la gravité ?", o: ["Einstein", "Newton", "Galilée", "Copernic"], r: 1 },
    { q: "Quelle est la capitale du Canada ?", o: ["Toronto", "Ottawa", "Montréal", "Vancouver"], r: 1 },
    { q: "Quel est le plus petit pays du monde ?", o: ["Monaco", "Vatican", "Malte", "Andorre"], r: 1 },
    { q: "Quelle est la capitale de l'Espagne ?", o: ["Barcelone", "Valence", "Madrid", "Séville"], r: 2 },
    { q: "Quel métal est liquide à température ambiante ?", o: ["Plomb", "Mercure", "Étain", "Cuivre"], r: 1 },
    { q: "Quelle vitamine est produite par le soleil ?", o: ["A", "B", "C", "D"], r: 3 },
    { q: "Quelle est la capitale de la Russie ?", o: ["Moscou", "St-Pétersbourg", "Kiev", "Minsk"], r: 0 },
    { q: "Quel est le plus grand désert du monde ?", o: ["Sahara", "Gobi", "Antarctique", "Kalahari"], r: 2 },
    { q: "Combien de cœurs possède une pieuvre ?", o: ["1", "2", "3", "8"], r: 2 },
    { q: "Quelle est la capitale du Portugal ?", o: ["Porto", "Lisbonne", "Faro", "Coimbra"], r: 1 },
    { q: "Qui est le créateur de Facebook ?", o: ["Steve Jobs", "Mark Zuckerberg", "Elon Musk", "Bill Gates"], r: 1 },
    { q: "Quel pays a offert la Statue de la Liberté aux USA ?", o: ["Italie", "France", "Angleterre", "Allemagne"], r: 1 },
    { q: "Quel est le symbole chimique de l'Or ?", o: ["Ag", "Fe", "Au", "Pb"], r: 2 },
    { q: "Quelle est la capitale de l'Islande ?", o: ["Oslo", "Helsinki", "Reykjavik", "Tallinn"], r: 2 },
    { q: "Quel est le plus grand océan ?", o: ["Atlantique", "Indien", "Pacifique", "Arctique"], r: 2 },
    { q: "Qui a écrit 'Le Petit Prince' ?", o: ["Hugo", "Saint-Exupéry", "Zola", "Camus"], r: 1 },
    { q: "Quelle est la capitale de la Grèce ?", o: ["Sparte", "Athènes", "Héraklion", "Patras"], r: 1 },
    { q: "Quel est le nom de notre galaxie ?", o: ["Andromède", "La Voie Lactée", "Orion", "Sombrero"], r: 1 },
    { q: "Quelle est la capitale de la Turquie ?", o: ["Istanbul", "Izmir", "Ankara", "Antalya"], r: 2 },
    { q: "Combien y a-t-il de planètes dans le système solaire ?", o: ["7", "8", "9", "10"], r: 1 },
    { q: "Qui a inventé l'ampoule électrique ?", o: ["Tesla", "Edison", "Bell", "Newton"], r: 1 },
    { q: "Quelle est la capitale de l'Autriche ?", o: ["Vienne", "Linz", "Salzbourg", "Innsbruck"], r: 0 },
    { q: "Quel est le plus grand mammifère marin ?", o: ["Requin Baleine", "Baleine Bleue", "Orque", "Grand Cachalot"], r: 1 },
    { q: "Quelle est la capitale de la Thaïlande ?", o: ["Phuket", "Bangkok", "Chiang Mai", "Pattaya"], r: 1 },
    { q: "En quelle année est tombé le mur de Berlin ?", o: ["1987", "1989", "1991", "1993"], r: 1 },
    { q: "Quelle est la capitale de la Pologne ?", o: ["Cracovie", "Varsovie", "Lodz", "Gdansk"], r: 1 },
    { q: "Qui a formulé E=mc² ?", o: ["Newton", "Einstein", "Hawking", "Curie"], r: 1 },
    { q: "Quelle est la capitale de la Suède ?", o: ["Oslo", "Copenhague", "Stockholm", "Helsinki"], r: 2 },
    { q: "Quel est l'animal qui tue le plus d'humains ?", o: ["Lion", "Serpent", "Moustique", "Requin"], r: 2 },
    { q: "Quelle est la capitale de la Suisse ?", o: ["Genève", "Zurich", "Berne", "Bâle"], r: 2 },
    { q: "Combien de joueurs dans une équipe de basket ?", o: ["5", "6", "7", "11"], r: 0 },
    { q: "Quelle est la capitale de l'Irlande ?", o: ["Belfast", "Dublin", "Galway", "Cork"], r: 1 },
    { q: "Qui a peint 'La Nuit Étoilée' ?", o: ["Monet", "Picasso", "Van Gogh", "Dali"], r: 2 },
    { q: "Quelle est la capitale de la Belgique ?", o: ["Bruges", "Gand", "Bruxelles", "Anvers"], r: 2 },
    { q: "Quel est l'oiseau le plus rapide en piqué ?", o: ["Aigle", "Faucon Pèlerin", "Martinet", "Colibri"], r: 1 },
    { q: "Quelle est la capitale du Brésil ?", o: ["Rio", "Sao Paulo", "Brasilia", "Salvador"], r: 2 },
    { q: "Quel est le composant principal du verre ?", o: ["Calcaire", "Argile", "Sable", "Sel"], r: 2 },
    { q: "Quelle est la capitale du Vietnam ?", o: ["Saïgon", "Hanoï", "Da Nang", "Huế"], r: 1 },
    { q: "Qui est le 'Roi de la Pop' ?", o: ["Elvis Presley", "Michael Jackson", "Prince", "David Bowie"], r: 1 },
    { q: "Quelle est la capitale du Mexique ?", o: ["Guadalajara", "Monterrey", "Mexico", "Cancun"], r: 2 },
    { q: "Quelle est la monnaie de la Chine ?", o: ["Yen", "Won", "Yuan", "Baht"], r: 2 },
    { q: "Quelle est la capitale de l'Egypte ?", o: ["Louxor", "Le Caire", "Alexandrie", "Gizeh"], r: 1 },
    { q: "Combien d'anneaux sur le drapeau olympique ?", o: ["4", "5", "6", "7"], r: 1 },
    { q: "Quelle est la capitale de l'Argentine ?", o: ["Buenos Aires", "Rosario", "Cordoba", "Santiago"], r: 0 },
    { q: "Qui a écrit 'Roméo et Juliette' ?", o: ["Hugo", "Molière", "Shakespeare", "Dante"], r: 2 },
    { q: "Quelle est la capitale de la Corée du Sud ?", o: ["Busan", "Séoul", "Pyongyang", "Incheon"], r: 1 },
    { q: "Quel est le plus haut sommet d'Afrique ?", o: ["Mont Kenya", "Kilimandjaro", "Atlas", "Sinai"], r: 1 },
    { q: "Quelle est la capitale du Maroc ?", o: ["Casablanca", "Marrakech", "Rabat", "Tanger"], r: 2 },
    { q: "Quel organe purifie le sang ?", o: ["Cœur", "Reins", "Poumons", "Estomac"], r: 1 },
    { q: "Quelle est la capitale du Canada ?", o: ["Toronto", "Ottawa", "Montréal", "Vancouver"], r: 1 },
    { q: "Quel est le sport le plus populaire au monde ?", o: ["Basket", "Cricket", "Football", "Tennis"], r: 2 },
    { q: "Quelle est la capitale de la Finlande ?", o: ["Stockholm", "Helsinki", "Oslo", "Tallinn"], r: 1 },
    { q: "Qui a découvert la pénicilline ?", o: ["Fleming", "Pasteur", "Curie", "Einstein"], r: 0 },
    { q: "Quelle est la capitale de la Colombie ?", o: ["Medellin", "Bogota", "Cali", "Carthagène"], r: 1 },
    { q: "Quelle planète est surnommée la planète rouge ?", o: ["Vénus", "Mars", "Jupiter", "Saturne"], r: 1 },
    { q: "Quelle est la capitale de l'Ukraine ?", o: ["Lviv", "Kiev", "Odessa", "Kharkiv"], r: 1 },
    { q: "Quel est l'animal le plus lent du monde ?", o: ["Escargot", "Tortue", "Paresseux", "Limace"], r: 2 },
    { q: "Quelle est la capitale de la Roumanie ?", o: ["Budapest", "Bucarest", "Sofia", "Belgrade"], r: 1 },
    { q: "Qui est le dieu de la foudre nordique ?", o: ["Odin", "Loki", "Thor", "Freya"], r: 2 },
    { q: "Quelle est la capitale de l'Iran ?", o: ["Bagdad", "Téhéran", "Riyad", "Kaboul"], r: 1 },
    { q: "Dans quelle ville se trouve le Colisée ?", o: ["Athènes", "Rome", "Naples", "Paris"], r: 1 },
    { q: "Quelle est la capitale de la Hongrie ?", o: ["Prague", "Budapest", "Bucarest", "Varsovie"], r: 1 },
    { q: "Quel est le métal utilisé dans les canettes ?", o: ["Fer", "Acier", "Aluminium", "Zinc"], r: 2 },
    { q: "Quelle est la capitale de la Norvège ?", o: ["Oslo", "Bergen", "Trondheim", "Stavanger"], r: 0 },
    { q: "Qui est le fondateur de Microsoft ?", o: ["Jobs", "Gates", "Bezos", "Musk"], r: 1 },
    { q: "Quelle est la capitale du Pérou ?", o: ["Cuzco", "Lima", "Arequipa", "Trujillo"], r: 1 },
    { q: "Quel fruit produit le vin ?", o: ["Pomme", "Raisin", "Poire", "Cerise"], r: 1 },
    { q: "Quelle est la capitale du Sénégal ?", o: ["Dakar", "Saint-Louis", "Thies", "Kaolack"], r: 0 },
    { q: "Quel paquebot a coulé en 1912 ?", o: ["Titanic", "Britannic", "Lusitania", "Olympic"], r: 0 },
    { q: "Quelle est la capitale du Chili ?", o: ["Valparaiso", "Santiago", "Concepcion", "La Serena"], r: 1 },
    { q: "Qui a sculpté 'Le Penseur' ?", o: ["Rodin", "Michel-Ange", "Bernini", "Donatello"], r: 0 },
    { q: "Quelle est la capitale de l'Arabie Saoudite ?", o: ["Djeddah", "Riyad", "La Mecque", "Médine"], r: 1 },
    { q: "Combien d'os possède un bébé à la naissance ?", o: ["206", "270", "300", "350"], r: 2 },
    { q: "Quelle est la capitale du Kenya ?", o: ["Mombasa", "Nairobi", "Kisumu", "Eldoret"], r: 1 },
    { q: "Quelle marque a un cheval cabré comme logo ?", o: ["Porsche", "Ferrari", "Lamborghini", "Mustang"], r: 1 },
    { q: "Quelle est la capitale de l'Indonésie ?", o: ["Bali", "Jakarta", "Surabaya", "Bandung"], r: 1 },
    { q: "Qui a écrit 'Hamlet' ?", o: ["Shakespeare", "Hugo", "Molière", "Goethe"], r: 0 },
    { q: "Quelle est la capitale de l'Irak ?", o: ["Mossoul", "Bagdad", "Bassora", "Erbil"], r: 1 },
    { q: "Quelle est la durée d'un match de foot (temps régulier) ?", o: ["80 min", "90 min", "100 min", "120 min"], r: 1 },
    { q: "Quelle est la capitale de Cuba ?", o: ["Varadero", "Santiago", "La Havane", "Holguin"], r: 2 },
    { q: "Quel est le plus grand pays du monde (superficie) ?", o: ["Chine", "Canada", "Russie", "USA"], r: 2 },
    { q: "Quelle est la capitale de l'Algérie ?", o: ["Oran", "Constantine", "Alger", "Annaba"], r: 2 },
    { q: "Quel super-héros a un bouclier ?", o: ["Iron Man", "Thor", "Captain America", "Hulk"], r: 2 },
    { q: "Quelle est la capitale de l'Irlande ?", o: ["Belfast", "Dublin", "Galway", "Cork"], r: 1 },
    { q: "Qui est le père de Luke Skywalker ?", o: ["Obi-Wan", "Yoda", "Dark Vador", "Palpatine"], r: 2 },
    { q: "Quelle est la capitale de la République Tchèque ?", o: ["Brno", "Prague", "Ostrava", "Plzen"], r: 1 },
    { q: "Quel est l'élément chimique 'Fe' ?", o: ["Fluor", "Fer", "Feldspath", "Fermium"], r: 1 },
    { q: "Quelle est la capitale du Danemark ?", o: ["Aarhus", "Odense", "Copenhague", "Aalborg"], r: 2 },
    { q: "Quel est l'animal emblème de Lacoste ?", o: ["Lion", "Tigre", "Crocodile", "Requin"], r: 2 },
    { q: "Quelle est la capitale de l'Estonie ?", o: ["Tallinn", "Tartu", "Narva", "Pärnu"], r: 0 },
    { q: "Qui a inventé le téléphone ?", o: ["Edison", "Bell", "Tesla", "Marconi"], r: 1 },
    { q: "Quelle est la capitale de la Lettonie ?", o: ["Riga", "Liepaja", "Ventspils", "Jelgava"], r: 0 },
    { q: "Quel bois est utilisé pour les crayons ?", o: ["Chêne", "Sapin", "Cèdre", "Bambou"], r: 2 },
    { q: "Quelle est la capitale de la Lituanie ?", o: ["Kaunas", "Vilnius", "Klaipeda", "Siauliai"], r: 1 },
    { q: "Quelle est la couleur du logo McDonald's ?", o: ["Bleu", "Jaune et Rouge", "Vert", "Noir"], r: 1 },
    { q: "Quelle est la capitale de Malte ?", o: ["Sliema", "La Valette", "Mdina", "Gozo"], r: 1 },
    { q: "Quel oiseau symbolise la paix ?", o: ["Corbeau", "Aigle", "Colombe", "Hibou"], r: 2 },
    { q: "Quelle est la capitale du Luxembourg ?", o: ["Esch", "Luxembourg", "Differdange", "Dudelange"], r: 1 },
    { q: "Quel est l'assistant vocal d'Amazon ?", o: ["Siri", "Alexa", "Cortana", "Google"], r: 1 },
    { q: "Quelle est la capitale de Chypre ?", o: ["Larnaca", "Limassol", "Nicosie", "Paphos"], r: 2 },
    { q: "Qui a peint 'Le Cri' ?", o: ["Munch", "Van Gogh", "Klimt", "Renoir"], r: 0 },
    { q: "Quelle est la capitale de la Géorgie ?", o: ["Batoumi", "Tbilissi", "Koutaïssi", "Roustavi"], r: 1 },
    { q: "Combien de minutes dans une journée ?", o: ["1200", "1440", "1600", "1840"], r: 1 },
    { q: "Quelle est la capitale de l'Arménie ?", o: ["Gumri", "Erevan", "Vanadzor", "Dilidjan"], r: 1 },
    { q: "Quel métal est le plus précieux ?", o: ["Or", "Platine", "Rhodium", "Argent"], r: 2 },
    { q: "Quelle est la capitale de l'Islande ?", o: ["Oslo", "Reykjavik", "Helsinki", "Tallinn"], r: 1 },
    { q: "Qui a peint 'La Cène' ?", o: ["Michel-Ange", "Raphaël", "Léonard de Vinci", "Botticelli"], r: 2 },
    { q: "Quelle est la capitale de l'Albanie ?", o: ["Durres", "Tirana", "Vlora", "Shkoder"], r: 1 },
    { q: "Quel est l'organe le plus volumineux du corps ?", o: ["Foie", "Poumon", "Cerveau", "Peau"], r: 3 },
    { q: "Quelle est la capitale de la Croatie ?", o: ["Split", "Zagreb", "Zadar", "Dubrovnik"], r: 1 },
    { q: "Combien de couleurs dans l'arc-en-ciel ?", o: ["5", "6", "7", "8"], r: 2 },
    { q: "Quelle est la capitale de la Serbie ?", o: ["Nis", "Novi Sad", "Belgrade", "Pristina"], r: 2 },
    { q: "Qui a écrit 'Les Misérables' ?", o: ["Zola", "Hugo", "Flaubert", "Balzac"], r: 1 },
    { q: "Quelle est la capitale de la Bulgarie ?", o: ["Sofia", "Plovdiv", "Varna", "Burgas"], r: 0 },
    { q: "Quel est le détective de Conan Doyle ?", o: ["Poirot", "Lupin", "Sherlock Holmes", "Maigret"], r: 2 },
    { q: "Quelle est la capitale de la Slovaquie ?", o: ["Bratislava", "Kosice", "Nitra", "Presov"], r: 0 },
    { q: "Qui a découvert la loi de la gravité ?", o: ["Galilée", "Newton", "Copernic", "Kepler"], r: 1 },
    { q: "Quelle est la capitale de la Slovénie ?", o: ["Maribor", "Celje", "Ljubljana", "Kranj"], r: 2 },
    { q: "Quel est l'élément 'Au' ?", o: ["Argent", "Aluminium", "Or", "Cuivre"], r: 2 },
    { q: "Quelle est la capitale du Monténégro ?", o: ["Podgorica", "Kotor", "Budva", "Cetinje"], r: 0 },
    { q: "Qui a peint le plafond de la chapelle Sixtine ?", o: ["Vinci", "Raphaël", "Michel-Ange", "Titien"], r: 2 },
    { q: "Quelle est la capitale de l'Ouzbékistan ?", o: ["Samarcande", "Tachkent", "Boukhara", "Khiva"], r: 1 },
    { q: "En quelle année l'homme a marché sur la lune ?", o: ["1965", "1969", "1972", "1959"], r: 1 },
    { q: "Quelle est la capitale du Kazakhstan ?", o: ["Almaty", "Astana", "Chymkent", "Aktau"], r: 1 },
    { q: "Quel est le plus grand reptile ?", o: ["Anaconda", "Crocodile Marin", "Dragon de Komodo", "Tortue"], r: 1 },
    { q: "Quelle est la capitale du Kirghizistan ?", o: ["Bichkek", "Och", "Karakol", "Naryn"], r: 0 },
    { q: "Quel est le plus grand pays d'Afrique ?", o: ["Nigeria", "Algérie", "Egypte", "Soudan"], r: 1 },
    { q: "Quelle est la capitale du Turkménistan ?", o: ["Achgabat", "Mary", "Turkmenabat", "Dashoguz"], r: 0 },
    { q: "Quelle est la langue la plus parlée ?", o: ["Anglais", "Espagnol", "Mandarin", "Hindi"], r: 2 },
    { q: "Quelle est la capitale du Tadjikistan ?", o: ["Douchanbé", "Khodjent", "Kulob", "Bokhtar"], r: 0 },
    { q: "Qui a inventé le World Wide Web ?", o: ["Jobs", "Gates", "Berners-Lee", "Zuckerberg"], r: 2 },
    { q: "Quelle est la capitale de l'Afghanistan ?", o: ["Herat", "Kaboul", "Kandahar", "Mazar"], r: 1 },
    { q: "Quel métal est liquide à 20°C ?", o: ["Plomb", "Étain", "Mercure", "Zinc"], r: 2 },
    { q: "Quelle est la capitale du Népal ?", o: ["Pokhara", "Katmandou", "Lalitpur", "Biratnagar"], r: 1 },
    { q: "Quel pays a inventé les pâtes ?", o: ["Italie", "Chine", "Grèce", "Tunisie"], r: 1 },
    { q: "Quelle est la capitale du Sri Lanka ?", o: ["Colombo", "Kandy", "Sri Jayawardenepura Kotte", "Galle"], r: 2 },
    { q: "Qui a écrit 'Don Quichotte' ?", o: ["Lorca", "Cervantès", "Dante", "Hugo"], r: 1 },
    { q: "Quelle est la capitale des Philippines ?", o: ["Cebu", "Manille", "Davao", "Quezon"], r: 1 },
    { q: "Quel est le plus petit pays du monde ?", o: ["Monaco", "Le Vatican", "Saint-Marin", "Andorre"], r: 1 },
    { q: "Quelle est la capitale de la Malaisie ?", o: ["Kuala Lumpur", "Penang", "Malacca", "Johor"], r: 0 },
    { q: "Combien d'anneaux sur le drapeau Olympique ?", o: ["3", "4", "5", "6"], r: 2 }
];

// --- VARIABLES DE JEU ---
let questionsPartie = [];
let indexQ = 0;
let timer;
let tempsRestant = 30;
let sonActive = true;
let j50Ok = true, jPubOk = true;

// Initialisation
window.onload = () => {
    document.getElementById('best-score').innerText = localStorage.getItem('mill_rec') || 0;
    
    document.getElementById('sound-toggle').onclick = function() {
        sonActive = !sonActive;
        this.innerText = sonActive ? "🔊 Son: ON" : "🔇 Son: OFF";
        if(!sonActive) document.getElementById('s-ambience').pause();
    };
};

function jouerSon(id) {
    if (!sonActive) return;
    const s = document.getElementById(id);
    if (s) { s.currentTime = 0; s.play().catch(() => {}); }
}

function recommencer() {
    indexQ = 0; j50Ok = true; jPubOk = true;
    document.getElementById('modal-end').classList.add('hidden');
    document.querySelectorAll('.joker-btn').forEach(b => { b.disabled = false; b.classList.remove('used'); });
    
    // Mélange 15 questions
    questionsPartie = [...DB].sort(() => Math.random() - 0.5).slice(0, 15);
    
    jouerSon('s-start');
    chargerQuestion();
}
function stopperTousLesSons() {
    const sons = ['s-start', 's-correct', 's-wrong', 's-ambience'];
    sons.forEach(id => {
        const s = document.getElementById(id);
        if (s) {
            s.pause();
            s.currentTime = 0; // Remet le son au début
        }
    });
}
// Dans ton script.js, remplace la fonction chargerQuestion par celle-ci :
function chargerQuestion() {
    clearInterval(timer);
    tempsRestant = 30;
    majTimerUI();

    const q = questionsPartie[indexQ];
    document.getElementById('question-text').innerText = q.q;
    
    const boutons = document.querySelectorAll('.answer-btn');
    boutons.forEach((btn, i) => {
        btn.querySelector('.text').innerText = q.o[i];
        btn.classList.remove('correct', 'wrong', 'hidden-opt');
        btn.disabled = false;
    });

    majLadder();

    // GESTION DU SON : On monte le volume progressivement
    if (sonActive) {
        const ambience = document.getElementById('s-ambience');
        ambience.volume = 0.5; // Pas trop fort pour laisser réfléchir
        ambience.play().catch(() => console.log("Audio en attente d'interaction"));
    }

    timer = setInterval(() => {
        tempsRestant--;
        majTimerUI();
        
        // Si le temps presse (moins de 10s), on peut stresser le joueur
        if(tempsRestant === 10) {
            // Optionnel : ajouter un petit battement de coeur ici
        }

        if (tempsRestant <= 0) finJeu("TEMPS ÉCOULÉ !");
    }, 1000);
}

// Modifie aussi verifierReponse pour couper l'ambiance net au clic
function verifierReponse(choix) {
    // 1. On arrête immédiatement le timer et TOUTE la musique en cours
    clearInterval(timer);
    stopperTousLesSons(); 
    
    const correct = questionsPartie[indexQ].r;
    const boutons = document.querySelectorAll('.answer-btn');
    boutons.forEach(b => b.disabled = true);

    if (choix === correct) {
        boutons[choix].classList.add('correct');
        // 2. On joue le son de victoire seul
        jouerSon('s-correct'); 
        
        setTimeout(() => {
            indexQ++;
            if (indexQ < 15) chargerQuestion();
            else finJeu("MILLIONNAIRE !");
        }, 2500); // On laisse un peu plus de temps pour entendre le son
    } else {
        boutons[choix].classList.add('wrong');
        boutons[correct].classList.add('correct');
        // 3. On joue le son d'échec seul
        jouerSon('s-wrong');
        setTimeout(() => finJeu("TERMINÉ"), 2500);
    }
}   
function majTimerUI() {
    const el = document.getElementById('timer-box');
    el.innerText = tempsRestant;
    
    if (tempsRestant <= 10) {
        el.style.color = "#e74c3c";
        el.classList.add('pulse'); // Effet visuel au lieu d'un son répétitif
    } else {
        el.style.color = "#f1c40f";
        el.classList.remove('pulse');
    }
}

function majLadder() {
    document.querySelectorAll('#money-ladder li').forEach(li => li.classList.remove('active'));
    const current = document.querySelector(`li[data-idx="${indexQ}"]`);
    if(current) current.classList.add('active');
}

// --- JOKERS ---
function utiliser5050() {
    if (!j50Ok) return;
    const correct = questionsPartie[indexQ].r;
    const boutons = document.querySelectorAll('.answer-btn');
    let faux = [0,1,2,3].filter(i => i !== correct).sort(() => Math.random() - 0.5).slice(0, 2);
    faux.forEach(i => boutons[i].classList.add('hidden-opt'));
    j50Ok = false; document.getElementById('j-50').classList.add('used');
}

function utiliserPublic() {
    if (!jPubOk) return;
    const correct = questionsPartie[indexQ].r;
    let stats = [0,0,0,0];
    stats[correct] = Math.floor(Math.random() * 40) + 40;
    let reste = 100 - stats[correct];
    [0,1,2,3].filter(i => i !== correct).forEach((idx, i, arr) => {
        let v = (i === arr.length - 1) ? reste : Math.floor(Math.random() * reste);
        stats[idx] = v; reste -= v;
    });
    stats.forEach((p, i) => {
        const b = document.getElementById(`bar-${i}`);
        b.style.height = p + "%"; b.innerText = p + "%";
    });
    document.getElementById('modal-pub').classList.remove('hidden');
    jPubOk = false; document.getElementById('j-pub').classList.add('used');
}

function fermerModale(id) { document.getElementById(id).classList.add('hidden'); }

function finJeu(titre) {
    clearInterval(timer);
    document.getElementById('s-ambience').pause();
    document.getElementById('end-title').innerText = titre;
    document.getElementById('end-msg').innerText = `Score : Question ${indexQ} / 15`;
    
    let rec = localStorage.getItem('mill_rec') || 0;
    if(indexQ > rec) localStorage.setItem('mill_rec', indexQ);
    document.getElementById('best-score').innerText = localStorage.getItem('mill_rec');
    
    document.getElementById('modal-end').classList.remove('hidden');
}