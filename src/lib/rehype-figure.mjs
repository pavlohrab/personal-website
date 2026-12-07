// Wraps a paragraph that holds only an image in <figure>, with the alt text
// as a journal-style caption ("Figure. <alt>"). No dependencies: walks the hast tree.
export default function rehypeFigure() {
	return (tree) => walk(tree);
}

function walk(node) {
	if (!node.children) return;
	node.children = node.children.map((child) => {
		if (child.type === 'element' && child.tagName === 'p') {
			const kids = child.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
			if (kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'img') {
				const img = kids[0];
				const alt = img.properties?.alt;
				const figure = { type: 'element', tagName: 'figure', properties: { className: ['md-figure'] }, children: [img] };
				if (alt) {
					figure.children.push({
						type: 'element',
						tagName: 'figcaption',
						properties: {},
						children: [
							{ type: 'element', tagName: 'b', properties: {}, children: [{ type: 'text', value: 'Figure.' }] },
							{ type: 'text', value: ' ' + alt + '.' },
						],
					});
				}
				return figure;
			}
		}
		walk(child);
		return child;
	});
}
