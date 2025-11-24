/* =============================================================== *\ 
   Container für filterbare Links (ud-link)
   🔎 Diese Datei implementiert das „passive“ Gegenstück zum aktiven Filtermodul.
   👉 Architektur: Bottom-up / Event-driven (reagiert auf externen Trigger)
   👉 Aufgabe: Initialisiert Isotope + reagiert auf Filteränderungen
   👉 Filterung erfolgt durch Abgleich mit data-tags-slug Attribut

   Voraussetzung: Filterbuttons feuern das Event "global-filter-change"
\* =============================================================== */

document.addEventListener("DOMContentLoaded", function () {
	(function ($) {
		// 🟢 Sammelt alle aktiven Filterwerte aus allen Gruppen
		function collectActiveFilters() {
			const filters = [];
			$(".filter-button-group").each(function () {
				const val = $(this).attr("data-current-filter");
				if (val && val !== "*") {
					filters.push(val);
				}
			});
			return filters;
		}

		// 🟢 Hauptfunktion: Filter anwenden auf alle .link-block-container
		function applyFilter() {
			const activeFilters = collectActiveFilters();
			const isAll = activeFilters.length === 0;

			$(".link-block-container").each(function (i) {
				const el = this;
				const $grid = $(el);

				// 🟢 Isotope initialisieren (nur 1× pro Grid)
				if (!el._isotopeInstance) {
					const $items = $grid.find(".wp-block-ud-link-block");

					// 🟢 Alphabetisch sortieren beim Laden
					const sortedItems = $items.sort((a, b) =>
						$(a).text().localeCompare($(b).text())
					);
					$grid.append(sortedItems);

					$grid.isotope({
						itemSelector: ".wp-block-ud-link-block",
						layoutMode: "fitRows",
						transitionDuration: "0.4s",
						masonry: {
							gutter: 16,
						},
					});

					el._isotopeInstance = true;
				} else {
				}

				// 🟢 LayoutMode anpassen je nach Filterstatus
				$grid.isotope({
					layoutMode: isAll ? "fitRows" : "vertical", // oder "masonry", etc.
				});

				// 🟢 Filterregel anwenden: jedes Element wird geprüft
				$grid.isotope("arrange", {
					filter: function () {
						try {
							if (isAll) return true;

							const tagsRaw =
								this.getAttribute("data-tags-slug") || "[]";
							const tags = JSON.parse(tagsRaw);
							const result = activeFilters.every((f) =>
								tags.includes(f)
							);

							return result;
						} catch (e) {
							console.warn("❌ Fehler beim Parsen von Tags:", e);
							return false;
						}
					},
				});
			});
		}

		// 🟢 Globales Event empfangen (von den Buttons ausgelöst)
		$(document).on("global-filter-change", function () {
			applyFilter();
		});

		// 🟢 Optionaler initialer Aufruf
		applyFilter();
	})(jQuery);
});




