document.addEventListener('DOMContentLoaded', () => {
    const examenContainer = document.getElementById('examen-container');
    const btnEnviar = document.getElementById('btn-enviar');
    const resultadoContainer = document.getElementById('resultado-container');

    // Función para obtener preguntas aleatorias sin repetición
    function obtenerPreguntasAleatorias(array, numPreguntas) {
        const shuffled = array.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, numPreguntas);
    }

    const preguntasSeleccionadas = obtenerPreguntasAleatorias(preguntas, 10);

    function mostrarPreguntas() {
        examenContainer.innerHTML = ''; // Limpiar el contenedor
        preguntasSeleccionadas.forEach((pregunta, index) => {
            const preguntaCard = document.createElement('div');
            preguntaCard.classList.add('pregunta-card');
            
            const preguntaHTML = `
                <h2>${index + 1}. ${pregunta.pregunta}</h2>
                <ul class="opciones-lista">
                    ${pregunta.opciones.map((opcion, i) => `
                        <li>
                            <label>
                                <input type="radio" name="pregunta${index}" value="${i}">
                                ${opcion}
                            </label>
                        </li>
                    `).join('')}
                </ul>
            `;
            preguntaCard.innerHTML = preguntaHTML;
            examenContainer.appendChild(preguntaCard);
        });
    }

    function revisarExamen() {
        let respuestasCorrectas = 0;
        let resultadosHTML = '';

        preguntasSeleccionadas.forEach((pregunta, index) => {
            const nombreRadio = `pregunta${index}`;
            const respuestaUsuario = document.querySelector(`input[name="${nombreRadio}"]:checked`);
            
            const esCorrecta = respuestaUsuario && parseInt(respuestaUsuario.value) === pregunta.respuestaCorrecta;

            if (esCorrecta) {
                respuestasCorrectas++;
            } else {
                // Retroalimentación para respuestas incorrectas
                resultadosHTML += `
                    <div class="pregunta-card">
                        <h2>${index + 1}. ${pregunta.pregunta}</h2>
                        <p style="color: red; font-weight: bold;">Tu respuesta es incorrecta.</p>
                        <div class="retroalimentacion">
                            <strong>Respuesta correcta:</strong> ${pregunta.opciones[pregunta.respuestaCorrecta]}<br>
                            <strong>Explicación:</strong> ${pregunta.retroalimentacion}
                        </div>
                    </div>
                `;
            }
        });

        const calificacion = (respuestasCorrectas / preguntasSeleccionadas.length) * 10;
        const claseResultado = calificacion >= 7 ? 'aprobado' : 'reprobado';

        resultadoContainer.innerHTML = `
            <div class="resultado ${claseResultado}">
                <h3>Resultados:</h3>
                <p>Obtuviste ${respuestasCorrectas} de ${preguntasSeleccionadas.length} preguntas correctas.</p>
                <p>Tu calificación es: <strong>${calificacion.toFixed(1)}</strong></p>
                ${resultadosHTML}
            </div>
        `;
        btnEnviar.disabled = true; // Desactivar el botón para evitar múltiples envíos
    }

    btnEnviar.addEventListener('click', revisarExamen);
    
    mostrarPreguntas();
});