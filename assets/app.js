import $ from 'jquery';
window.$ = window.jQuery = $;

// Import des bibliothèques de base
// import './vendor/global/global.min.js';
import './bootstrap.js';
import 'bootstrap';

// Import des bibliothèques personnalisées
import './js/custom.js';
import './vendor/deznav/deznav.min.js';
// import './vendor/bootstrap-select/dist/js/bootstrap-select.min.js';
// import './vendor/apexchart/apexchart.js';
// import "./vendor/chart-js/chart.bundle.min.js";
// import "./vendor/waypoints/jquery.waypoints.min.js";
// import "./vendor/jquery.counterup/jquery.counterup.min.js";
// import './js/dashboard/dashboard-1.js';

// Import des styles
import './styles/app.css';

// Fonction pour initialiser les composants
function initializeComponents() {
    try {
        // Nettoyage avant initialisation
        if (typeof $.fn.tooltip === 'function') {
            $('[data-bs-toggle="tooltip"]').tooltip('dispose');
        }
        if (typeof $.fn.dropdown === 'function') {
            $('.dropdown-toggle').dropdown('dispose');
        }
        if (typeof $.fn.metisMenu === 'function') {
            $('.metismenu').metisMenu('dispose');
        }
        if (typeof $.fn.modal === 'function') {
            $('.modal').modal('dispose');
        }
        if (typeof $.fn.tab === 'function') {
            $('a[data-bs-toggle="tab"]').tab('dispose');
        }
        if (typeof $.fn.popover === 'function') {
            $('[data-bs-toggle="popover"]').popover('dispose');
        }

        // Initialisation des composants
        if (typeof $.fn.tooltip === 'function') {
            $('[data-bs-toggle="tooltip"]').tooltip();
        }

        if (typeof $.fn.dropdown === 'function') {
            $('.dropdown-toggle').dropdown();
        }

        if (typeof $.fn.metisMenu === 'function') {
            $('.metismenu').metisMenu();
        }

        if (typeof $.fn.selectpicker === 'function') {
            $('.selectpicker').selectpicker();
        }

        if (typeof $.fn.modal === 'function') {
            $('.modal').modal();
        }

        if (typeof $.fn.tab === 'function') {
            $('a[data-bs-toggle="tab"]').on('click', function (e) {
                e.preventDefault();
                $(this).tab('show');
            });
        }

        if (typeof $.fn.popover === 'function') {
            $('[data-bs-toggle="popover"]').popover();
        }

        if (typeof $.fn.counterUp === 'function' && typeof Waypoint !== 'undefined') {
            $('.counter').counterUp({
                delay: 10,
                time: 1000
            });
        }
    } catch (error) {
        console.error('Erreur lors de l\'initialisation des composants:', error);
    }
}

// Gestion du rechargement des composants
document.addEventListener('DOMContentLoaded', initializeComponents);
document.addEventListener('turbo:load', initializeComponents);

// Gestion du nettoyage avant le rendu
document.addEventListener('turbo:before-render', () => {
    try {
        $(document).off(); // Supprime tous les écouteurs d'événements jQuery
        $('script[data-turbo-eval="false"]').remove(); // Supprime les scripts évalués
    } catch (error) {
        console.error('Erreur lors du nettoyage avant rendu:', error);
    }
});

// Gestion des erreurs de chargement Turbo
document.addEventListener('turbo:before-fetch-response', (event) => {
    try {
        if (event.detail.fetchResponse.succeeded === false) {
            event.preventDefault();
            window.location.href = event.detail.fetchResponse.location;
        }
    } catch (error) {
        console.error('Erreur lors du traitement de la réponse Turbo:', error);
    }
});

// Désactiver le cache pour les requêtes Turbo
if (typeof Turbo !== 'undefined') {
    Turbo.session.drive = false;
}

console.log('Application JavaScript initialisée avec succès');
