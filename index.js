if (
	typeof wp !== "undefined" &&
	wp.blocks &&
	wp.element &&
	(wp.blockEditor || wp.editor)
) {
	const { registerBlockType } = wp.blocks;
	const { useBlockProps, InnerBlocks } = wp.blockEditor || wp.editor;
	const { createElement } = wp.element;

	registerBlockType("ud/ud-link-filter-container-block", {
		edit: function () {
			const blockProps = useBlockProps({
				className: "link-block-container",
			});
			return createElement(
				"div",
				blockProps,
				createElement(
					"div",
					null,
			        createElement('p', { className: 'link-editor-hint' }, 'Container für filtergesteuerte Link-Blocks'),
					createElement(InnerBlocks, {
						allowedBlocks: ["ud/link-block"],
					})
				)
			);
		},
		save: function () {
			// useBlockProps ist im save-Modus nicht nötig, daher einfach mit className
			return createElement(
				"div",
				{ className: "link-block-container" },
				createElement(InnerBlocks.Content)
			);
		},
	});

	document.addEventListener("DOMContentLoaded", function () {
		// Dein Custom für editor JS hier, falls nötig
		
	});
} else {
	console.error("WordPress Block-Editor Scripts nicht geladen!");
}
