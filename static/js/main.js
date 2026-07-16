document.addEventListener('DOMContentLoaded', () => {
    // Selecciona todos los elementos con la clase 'read-more' y les añade el evento de clic
    document.querySelectorAll('.read-more').forEach(button => {
        button.addEventListener('click', function (event) {
            // Previene el comportamiento por defecto del evento
            event.preventDefault();
            // Busca el elemento padre más cercano con la clase 'card-body'
            const cardBody = this.closest('.card-body');
            if (cardBody) {
                // Muestra el elemento con la clase 'more-info' dentro de 'card-body'
                const moreInfo = cardBody.querySelector('.more-info');
                if (moreInfo) moreInfo.style.display = 'block';
                // Oculta el botón 'read-more' que fue clicado
                this.style.display = 'none';
                // Muestra el botón 'read-less' dentro de 'card-body'
                const readLess = cardBody.querySelector('.read-less');
                if (readLess) readLess.style.display = 'inline-block';
            }
        });
    });

    // Selecciona todos los elementos con la clase 'read-less' y les añade el evento de clic
    document.querySelectorAll('.read-less').forEach(button => {
        button.addEventListener('click', function (event) {
            // Previene el comportamiento por defecto del evento
            event.preventDefault();
            // Busca el elemento padre más cercano con la clase 'card-body'
            const cardBody = this.closest('.card-body');
            if (cardBody) {
                // Oculta el elemento con la clase 'more-info' dentro de 'card-body'
                const moreInfo = cardBody.querySelector('.more-info');
                if (moreInfo) moreInfo.style.display = 'none';
                // Oculta el botón 'read-less' que fue clicado
                this.style.display = 'none';
                // Muestra el botón 'read-more' dentro de 'card-body'
                const readMore = cardBody.querySelector('.read-more');
                if (readMore) readMore.style.display = 'inline-block';
            }
        });
    });
});
