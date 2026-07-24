const btnCargar = document.getElementById('btnCargar');
const lista= document.getElementById('listaUsuarios');

btnCargar.addEventListener('click', () => {
    //1. Iniciar la peticion fetch
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(respuesta => {
            //2. verificar si la respuesta es correcta
            if (!respuesta.ok) throw new Error('Error en la red');
            //3. Convertir la respuesta a JSON
            return respuesta.json();
        })
        .then(datos => {
            //4. Limpiar la lista antes de agregar nuevos elementos 
            lista.innerHTML = '';
            //5. Recorrer los datos y agregarlos a la lista
            datos.forEach(usuario => {
                const li = document.createElement('li');
                li.textContent = `${usuario.name} - Email: ${usuario.email}`;
                lista.appendChild(li);
            });
        })
        .catch(error => console.error('Error al cargar los usuarios:', error));
});