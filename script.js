// Tömb a városok tárolására
let varosok = ["Budapest", "Debrecen", "Szeged", "Pécs"];

// 1. Függvény: Városok listázása
function listazVarosok() {
    const listaElem = document.getElementById('varosLista');
    if (!listaElem) return;
    
    listaElem.innerHTML = '';
    
    // Ciklus - városok listázása
    for (let i = 0; i < varosok.length; i++) {
        const elem = document.createElement('div');
        elem.className = 'lista-elem';
        elem.textContent = varosok[i];
        listaElem.appendChild(elem);
    }
}

// 2. Függvény: Új város hozzáadása
function hozzaad() {
    const input = document.getElementById('ujVaros');
    if (!input) return;
    
    const ujVaros = input.value.trim();
    
    // Logikai művelet - ellenőrizzük, nem üres-e
    if (ujVaros === '') {
        alert("Kérjük, írja be a város nevét!");
        return;
    }
    
    // Új város hozzáadása
    varosok.push(ujVaros);
    
    // Lista frissítése
    listazVarosok();
    input.value = '';
}

// 3. Függvény: Keresés (paraméteres)
function keres() {
    const kereso = document.getElementById('kereso');
    const talalat = document.getElementById('talalat');
    
    if (!kereso || !talalat) return;
    
    const keresoSzo = kereso.value.toLowerCase();
    let talalt = false;
    
    // Keresés - programozási tétel
    for (let i = 0; i < varosok.length; i++) {
        if (varosok[i].toLowerCase() === keresoSzo) {
            talalat.textContent = "Megvan: " + varosok[i];
            talalt = true;
            break;
        }
    }
    
    // Elágazás - ha nem találta meg
    if (!talalt) {
        talalat.textContent = "Nincs ilyen város a listában";
    }
}

// 4. Függvény: Hőmérséklet átváltás
function atvaltas() {
    const celsius = parseFloat(document.getElementById('celsius').value);
    const eredmeny = document.getElementById('eredmeny');
    
    if (!eredmeny) return;
    
    // Aritmetikai művelet
    const fahrenheit = (celsius * 9/5) + 32;
    
    // Elágazás - ellenőrizzük, hogy szám-e
    if (isNaN(celsius)) {
        eredmeny.textContent = "Kérjük, adjon meg számot!";
    } else {
        eredmeny.textContent = celsius + "°C = " + fahrenheit.toFixed(1) + "°F";
    }
}

// 5. Függvény: Statisztikák
function mutatStatisztikakat() {
    const stat = document.getElementById('statisztika');
    if (!stat) return;
    
    // Számlálás - programozási tétel
    let db = 0;
    for (let i = 0; i < varosok.length; i++) {
        db++;
    }
    
    // Maximum keresés - programozási tétel
    let leghosszabb = "";
    for (let i = 0; i < varosok.length; i++) {
        if (varosok[i].length > leghosszabb.length) {
            leghosszabb = varosok[i];
        }
    }
    
    stat.innerHTML = `
        <div class="stat-elem">Városok száma: ${db}</div>
        <div class="stat-elem">Leghosszabb név: ${leghosszabb}</div>
        <div class="stat-elem">Utolsó város: ${varosok[varosok.length - 1] || "nincs"}</div>
    `;
}

// 6. Függvény: Meleg vagy hideg?
function melegE() {
    const homerseklet = parseFloat(document.getElementById('homerseklet').value);
    const eredmeny = document.getElementById('melegEredmeny');
    
    if (!eredmeny) return;
    
    // Logikai művelet - hőmérséklet kategorizálása
    if (homerseklet > 25) {
        eredmeny.textContent = "🌞 Meleg van!";
    } else if (homerseklet > 15) {
        eredmeny.textContent = "😊 Kellemes idő";
    } else if (homerseklet > 0) {
        eredmeny.textContent = "🧊 Hideg van";
    } else {
        eredmeny.textContent = "❄️ Nagyon hideg van!";
    }
}

// Oldal betöltésekor városok listázása
document.addEventListener('DOMContentLoaded', function() {  //Ez a kód várja, hogy a weboldal teljesen betöltődjön, majd automatikusan meghívja a listazVarosok() függvényt.
    listazVarosok();
});   