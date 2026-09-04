import { o as head } from "../../chunks/server.js";
//#region src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	let { children } = $$props;
	head("12qhfyh", $$renderer, ($$renderer) => {
		$$renderer.title(($$renderer) => {
			$$renderer.push(`<title>Md. Rakibur Rahman Talukder — Software engineer</title>`);
		});
		$$renderer.push(`<meta name="description" content="Software engineer with a frontend focus, building thoughtful product experiences. Based in Dhaka, Bangladesh."/>`);
	});
	children($$renderer);
	$$renderer.push(`<!---->`);
}
//#endregion
export { _layout as default };
