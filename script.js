document.addEventListener('DOMContentLoaded', () => {
    // 1. Barra de progreso de lectura
    const progressBar = document.querySelector('.reading-progress');

    window.addEventListener('scroll', () => {
        let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

    // 3. Animaciones Reveal al hacer scroll (para que el texto aparezca suavemente)
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        let windowHeight = window.innerHeight;
        let elementVisible = 120; // Cuándo debe aparecer el elemento (px antes del borde inferior)
        
        reveals.forEach(reveal => {
            let elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });

        // 4. Activar Gráfico animado si es visible
        const chartSection = document.querySelector('#data-section');
        if (chartSection && chartSection.getBoundingClientRect().top < windowHeight - 150) {
            const bars = document.querySelectorAll('.bar');
            bars.forEach(bar => {
                const targetWidth = bar.getAttribute('style').split(':')[1].trim();
                bar.style.width = targetWidth; // Anima el ancho
            });
        }
    }
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Detección inicial al cargar

    // 5. Interactividad del Video Documental
    const videoOverlay = document.getElementById('play-video');
    const iframe = document.getElementById('youtube-frame');
    
    if (videoOverlay) {
        videoOverlay.addEventListener('click', () => {
            videoOverlay.classList.add('hidden');
            // Hacer autoplay en el iframe agregando el parámetro
            let src = iframe.src;
            if(!src.includes('autoplay=1')) {
               iframe.src = src + "&autoplay=1";
            }
        });
    }

    // 6. Módulo Interactivo: Detector de Greenwashing
    const quizBtns = document.querySelectorAll('.quiz-btn');
    const quizResult = document.getElementById('quiz-result');
    const resultTag = quizResult.querySelector('.result-tag');
    const resultText = quizResult.querySelector('.result-text');

    quizBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Reiniciar estado
            quizBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');

            // Obtener datos del botón
            const answer = btn.getAttribute('data-answer');
            const explanation = btn.getAttribute('data-explanation');

            // Llenar e ilustrar el resultado
            if(answer === 'greenwashing') {
                resultTag.textContent = 'ALERTA: POSIBLE GREENWASHING';
                resultTag.className = 'result-tag greenwashing';
            } else {
                resultTag.textContent = 'INDICIO DE COMPROMISO REAL';
                resultTag.className = 'result-tag real';
            }
            resultText.textContent = explanation;

            quizResult.classList.remove('show');
            // Timeout pequeño para efecto visual de cambio
            setTimeout(() => {
                quizResult.classList.add('show');
            }, 50);
        });
    });

    // 7. Tabs del Gráfico Evolutivo (Simulado con Vanilla JS)
    const tabs = document.querySelectorAll('.tab');
    const chartBars = document.querySelectorAll('.bar');
    const barValues = document.querySelectorAll('.bar-value');
    
    // Datos de la gráfica simulados para la experiencia narrativa
    const chartData = {
        crecimiento: [
            { w: '30%', v: '250+' },
            { w: '50%', v: '540+' },
            { w: '75%', v: '1,200+' },
            { w: '95%', v: '2,500+' }
        ],
        impacto: [
            { w: '12%', v: '1.2%' },
            { w: '14%', v: '1.4%' },
            { w: '17%', v: '1.7%' },
            { w: '15%', v: '1.5%' }
        ]
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const target = tab.getAttribute('data-target');
            const data = chartData[target];
            
            chartBars.forEach((bar, index) => {
                // Volver a cero para ver la animación
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = data[index].w;
                    barValues[index].textContent = data[index].v;
                    
                    // Colorear dependiendo del tab activo (rojo alerta, verde crecimiento)
                    if(target === 'impacto') {
                        bar.style.background = 'linear-gradient(90deg, #111, var(--accent))';
                    } else {
                        bar.style.background = 'linear-gradient(90deg, #111, var(--green-real))';
                    }
                }, 100);
            });
        });
    });
});
