function buscarUsuario() {
    const user = document.getElementById('username').value;
    const resultadoDiv = document.getElementById('resultado');

    // 1. Iniciamos la peticion AJAX
    fetch(`https://api.github.com/users/${user}`)
        .then(response => {
            if (!response.ok) throw new Error('Usuario no encontrado');
            return response.json();
        })
        .then(data => {
            // Manipulamos el DOM con los datos recibidos
            resultadoDiv.innerHTML = `
            <img src="${data.avatar_url}" width="100" />
            <h3>${data.name || 'Sin nombre'}</h3>
            <p>${data.bio || 'Sin biografia'}</p>
            `;
        })
        .catch (error => {
            resultadoDiv.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
        })
}