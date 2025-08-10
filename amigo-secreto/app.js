// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Lista para almacenar los nombres de los amigos que se irán añadiendo.
let amigos = [];


//Función para agregar un nuevo nombre a la lista de amigos
 
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    // Evita agregar nombres vacíos
    if (nombre === '') {
        alert('Por favor, ingrese un nombre válido.');
        return;
    }
    // Agrega el nombre a la lista interna y actualiza la visualización
    amigos.push(nombre);
    actualizarListaAmigos();
    // Limpia el campo de entrada para la siguiente entrada
    input.value = '';
}

//Función para realizar el sorteo del amigo secreto
function sortearAmigo() {
    if (amigos.length === 0) {
        alert('Agrega al menos un participante para realizar el sorteo.');
        return;
    }
    // Oculta o limpia la lista de nombres en la interfaz para mostrar únicamente el resultado
    const listaUL = document.getElementById('listaAmigos');
    listaUL.innerHTML = '';

    // Selecciona un nombre aleatorio
    const indice = Math.floor(Math.random() * amigos.length);
    const nombreSorteado = amigos[indice];

    // Muestra el resultado
    const resultadoUL = document.getElementById('resultado');
    resultadoUL.innerHTML = '';
    const li = document.createElement('li');
    li.textContent = `El amigo secreto sorteado es: ${nombreSorteado}`;
    li.style.color = '#05DF05';
    li.style.fontWeight = 'bold';
    resultadoUL.appendChild(li);
}


//Actualiza la lista visual de amigos
function actualizarListaAmigos() {
    const listaUL = document.getElementById('listaAmigos');
    listaUL.innerHTML = '';
    amigos.forEach(nombre => {
        const li = document.createElement('li');
        li.textContent = nombre;
        listaUL.appendChild(li);
    });
}
