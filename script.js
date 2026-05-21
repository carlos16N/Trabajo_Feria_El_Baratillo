        // --- VARIABLES DE ANIMACIÓN ---
        let posX = 200;       
        // SOLUCIÓN EJERCICIO 1: Velocidad aumentada a 3
        let velocidad = 0.5;    

        // --- BUCLE DE ANIMACIÓN DE CANVAS ---
        function animarLogo() {
            const canvas = document.getElementById('logoCanvas');
            const ctx = canvas.getContext('2d');

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // SOLUCIÓN EJERCICIO 2: Color de fondo temático nocturno
            ctx.fillStyle = '#2e1065'; 
            ctx.fillRect(10, 10, 380, 60);

            // SOLUCIÓN EJERCICIO 2: Color del marco brillante en verde
            ctx.strokeStyle = '#22c55e'; 
            ctx.lineWidth = 4;
            ctx.strokeRect(15, 15, 370, 40);

            posX = posX + velocidad;

            if (posX > 270 || posX < 130) {
                velocidad = velocidad * -1; 
            }

            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 22px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('FERIA "EL BARATILLO"', posX, 45);

            requestAnimationFrame(animarLogo);
        }

        // Iniciar la animación al cargar
        window.onload = animarLogo;

        // --- INTERACTIVIDAD DINÁMICA DE LA INTERFAZ ---
        function mostrarDetalle(nombre, precio, descripcion) {
            const contenedorInfo = document.getElementById('vista-previa');
            
            contenedorInfo.innerHTML = `
                <h4>${nombre}</h4>
                <p><strong>Precio Especial:</strong> ${precio}</p>
                <p>${descripcion}</p>
                <button class="btn-producto" style="background-color:#10b981; width:100%; margin-top:10px; border:none; padding:10px; color:white; border-radius:5px; cursor:pointer; font-weight:bold;">
                    🛒 Apartar Producto
                </button>
            `;
        }