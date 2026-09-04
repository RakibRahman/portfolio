import { At as fallback, C as attr, a as ensure_array_like, c as rest_props, d as spread_props, i as element, l as sanitize_props, n as bind_props, r as derived, t as attributes, u as slot, w as escape_html } from "../../chunks/server.js";
//#region src/lib/data/identity.ts
var identity = {
	name: "Md. Rakibur Rahman Talukder",
	role: "Software engineer",
	location: "Dhaka, Bangladesh",
	email: "md.rr.talukder@gmail.com",
	github: "https://github.com/RakibRahman",
	linkedin: "https://www.linkedin.com/in/md-rakibur-rahman-talukder-04666519a/",
	devto: "https://dev.to/rakibrahman",
	codewars: "https://www.codewars.com/users/RakibRahman",
	resume: "/resume.pdf"
};
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/defaultAttributes.js
var defaultAttributes = {
	outline: {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		"stroke-width": 2,
		"stroke-linecap": "round",
		"stroke-linejoin": "round"
	},
	filled: {
		xmlns: "http://www.w3.org/2000/svg",
		width: 24,
		height: 24,
		viewBox: "0 0 24 24",
		fill: "currentColor",
		stroke: "none"
	}
};
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/Icon.svelte
function Icon($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	const $$restProps = rest_props($$sanitized_props, [
		"type",
		"name",
		"color",
		"size",
		"stroke",
		"iconNode"
	]);
	$$renderer.component(($$renderer) => {
		let type = $$props["type"];
		let name = $$props["name"];
		let color = fallback($$props["color"], "currentColor");
		let size = fallback($$props["size"], 24);
		let stroke = fallback($$props["stroke"], 2);
		let iconNode = $$props["iconNode"];
		$$renderer.push(`<svg${attributes({
			...defaultAttributes[type],
			...$$restProps,
			width: size,
			height: size,
			class: `tabler-icon tabler-icon-${name} ${$$sanitized_props.class ?? ""}`,
			...type === "filled" ? { fill: color } : {
				"stroke-width": stroke,
				stroke: color
			}
		}, void 0, void 0, void 0, 3)}><!--[-->`);
		const each_array = ensure_array_like(iconNode);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let [tag, attrs] = each_array[$$index];
			element($$renderer, tag, () => {
				$$renderer.push(`${attributes({ ...attrs }, void 0, void 0, void 0, 3)}`);
			});
		}
		$$renderer.push(`<!--]--><!--[-->`);
		slot($$renderer, $$props, "default", {}, null);
		$$renderer.push(`<!--]--></svg>`);
		bind_props($$props, {
			type,
			name,
			color,
			size,
			stroke,
			iconNode
		});
	});
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/article.svelte
function Article($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "article"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M3 6a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -12" }],
				["path", { "d": "M7 8h10" }],
				["path", { "d": "M7 12h10" }],
				["path", { "d": "M7 16h10" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/brand-github.svelte
function Brand_github($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "brand-github"
		},
		$$sanitized_props,
		{
			iconNode: [["path", { "d": "M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" }]],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/brand-linkedin.svelte
function Brand_linkedin($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "brand-linkedin"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M8 11v5" }],
				["path", { "d": "M8 8v.01" }],
				["path", { "d": "M12 16v-5" }],
				["path", { "d": "M16 16v-3a2 2 0 1 0 -4 0" }],
				["path", { "d": "M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4l0 -10" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/building-bank.svelte
function Building_bank($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "building-bank"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M3 21l18 0" }],
				["path", { "d": "M3 10l18 0" }],
				["path", { "d": "M5 6l7 -3l7 3" }],
				["path", { "d": "M4 10l0 11" }],
				["path", { "d": "M20 10l0 11" }],
				["path", { "d": "M8 14l0 3" }],
				["path", { "d": "M12 14l0 3" }],
				["path", { "d": "M16 14l0 3" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/code.svelte
function Code($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "code"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M7 8l-4 4l4 4" }],
				["path", { "d": "M17 8l4 4l-4 4" }],
				["path", { "d": "M14 4l-4 16" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/drag-drop.svelte
function Drag_drop($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "drag-drop"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M19 11v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2" }],
				["path", { "d": "M13 13l9 3l-4 2l-2 4l-3 -9" }],
				["path", { "d": "M3 3l0 .01" }],
				["path", { "d": "M7 3l0 .01" }],
				["path", { "d": "M11 3l0 .01" }],
				["path", { "d": "M15 3l0 .01" }],
				["path", { "d": "M3 7l0 .01" }],
				["path", { "d": "M3 11l0 .01" }],
				["path", { "d": "M3 15l0 .01" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/layout-board.svelte
function Layout_board($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "layout-board"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12" }],
				["path", { "d": "M4 9h8" }],
				["path", { "d": "M12 15h8" }],
				["path", { "d": "M12 4v16" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/mail.svelte
function Mail($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "mail"
		},
		$$sanitized_props,
		{
			iconNode: [["path", { "d": "M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" }], ["path", { "d": "M3 7l9 6l9 -6" }]],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/pencil.svelte
function Pencil($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "pencil"
		},
		$$sanitized_props,
		{
			iconNode: [["path", { "d": "M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4" }], ["path", { "d": "M13.5 6.5l4 4" }]],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/report-analytics.svelte
function Report_analytics($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "report-analytics"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2" }],
				["path", { "d": "M9 5a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2" }],
				["path", { "d": "M9 17v-5" }],
				["path", { "d": "M12 17v-1" }],
				["path", { "d": "M15 17v-3" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/shopping-cart.svelte
function Shopping_cart($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "shopping-cart"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M4 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }],
				["path", { "d": "M15 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" }],
				["path", { "d": "M17 17h-11v-14h-2" }],
				["path", { "d": "M6 5l14 1l-1 7h-13" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/terminal-2.svelte
function Terminal_2($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "outline",
			name: "terminal-2"
		},
		$$sanitized_props,
		{
			iconNode: [
				["path", { "d": "M8 9l3 3l-3 3" }],
				["path", { "d": "M13 15l3 0" }],
				["path", { "d": "M3 6a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -12" }]
			],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region node_modules/@tabler/icons-svelte/dist/icons/point-filled.svelte
function Point_filled($$renderer, $$props) {
	const $$sanitized_props = sanitize_props($$props);
	Icon($$renderer, spread_props([
		{
			type: "filled",
			name: "point-filled"
		},
		$$sanitized_props,
		{
			iconNode: [["path", { "d": "M12 7a5 5 0 1 1 -4.995 5.217l-.005 -.217l.005 -.217a5 5 0 0 1 4.995 -4.783z" }]],
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				slot($$renderer, $$props, "default", {}, null);
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		}
	]));
}
//#endregion
//#region src/lib/components/Nav.svelte
function Nav($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const navItems = [
			{
				label: "Experience",
				href: "#experience"
			},
			{
				label: "Work",
				href: "#work"
			},
			{
				label: "Skills",
				href: "#skills"
			},
			{
				label: "Open source",
				href: "#open-source"
			}
		];
		$$renderer.push(`<header class="site-header svelte-1h32yp1"><div class="inner container svelte-1h32yp1"><a class="brand svelte-1h32yp1" href="#top" aria-label="Back to top"><span class="brand-icon svelte-1h32yp1" aria-hidden="true">`);
		Code($$renderer, { size: 15 });
		$$renderer.push(`<!----></span> <span class="brand-name svelte-1h32yp1">Rakibur Rahman</span></a> <nav class="nav svelte-1h32yp1" aria-label="Primary navigation"><!--[-->`);
		const each_array = ensure_array_like(navItems);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			$$renderer.push(`<a${attr("href", item.href)} class="svelte-1h32yp1">${escape_html(item.label)}</a>`);
		}
		$$renderer.push(`<!--]--> <a class="cta svelte-1h32yp1"${attr("href", `mailto:${identity.email}`)}>Get in touch</a></nav></div></header>`);
	});
}
//#endregion
//#region src/lib/components/Hero.svelte
function Hero($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		$$renderer.push(`<section class="hero svelte-1q37ri0" id="top"><div class="text-wrap svelte-1q37ri0"><span class="availability svelte-1q37ri0">`);
		Point_filled($$renderer, { size: 13 });
		$$renderer.push(`<!----> Open to new work</span> <h1 class="svelte-1q37ri0">${escape_html(identity.name)}</h1> <p class="summary svelte-1q37ri0">I'm a software engineer in Dhaka. For about five years I've been building web apps in React
			and TypeScript, mostly the kind where performance and accessibility actually matter. These days
			I write Kotlin on the server too, I'm learning Go in my own time, and Claude Code and Codex
			handle a fair bit of the grunt work.</p> <div class="profile-links svelte-1q37ri0"><a${attr("href", `mailto:${identity.email}`)} class="link-filled svelte-1q37ri0">`);
		Mail($$renderer, { size: 15 });
		$$renderer.push(`<!----> ${escape_html(identity.email)}</a> <a${attr("href", identity.github)} target="_blank" rel="noreferrer" class="link-outlined svelte-1q37ri0">`);
		Brand_github($$renderer, { size: 15 });
		$$renderer.push(`<!----> GitHub</a> <a${attr("href", identity.linkedin)} target="_blank" rel="noreferrer" class="link-outlined svelte-1q37ri0">`);
		Brand_linkedin($$renderer, { size: 15 });
		$$renderer.push(`<!----> LinkedIn</a> <a${attr("href", identity.devto)} target="_blank" rel="noreferrer" class="link-outlined svelte-1q37ri0">`);
		Pencil($$renderer, { size: 15 });
		$$renderer.push(`<!----> Writing</a></div></div> <div class="portrait-wrap svelte-1q37ri0"><img src="/images/portrait.jpg" alt="Portrait of Md. Rakibur Rahman Talukder" class="svelte-1q37ri0"/></div></section>`);
	});
}
//#endregion
//#region src/lib/components/Section.svelte
function Section($$renderer, $$props) {
	let { title, subtitle, id, children } = $$props;
	$$renderer.push(`<section class="section svelte-7a8mnf"${attr("id", id)}><div class="section-header svelte-7a8mnf"><h2 class="svelte-7a8mnf">${escape_html(title)}</h2> `);
	if (subtitle) $$renderer.push(`<!--[0--><span class="subtitle svelte-7a8mnf">${escape_html(subtitle)}</span>`);
	else $$renderer.push("<!--[-1-->");
	$$renderer.push(`<!--]--></div> `);
	children($$renderer);
	$$renderer.push(`<!----></section>`);
}
//#endregion
//#region src/lib/components/Tag.svelte
function Tag($$renderer, $$props) {
	let { label } = $$props;
	$$renderer.push(`<span class="tag svelte-1famv1g">${escape_html(label)}</span>`);
}
//#endregion
//#region src/lib/components/RoleRow.svelte
function RoleRow($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { item } = $$props;
		$$renderer.push(`<article class="role-row svelte-19a4tew"><div class="meta svelte-19a4tew"><span class="company svelte-19a4tew">${escape_html(item.company)}</span> <span class="date svelte-19a4tew">${escape_html(item.dates)}</span> <span class="location svelte-19a4tew">${escape_html(item.location)}</span></div> <div class="details svelte-19a4tew"><span class="title svelte-19a4tew">${escape_html(item.title)}</span> <p class="svelte-19a4tew">${escape_html(item.description)}</p> <div class="tags svelte-19a4tew"><!--[-->`);
		const each_array = ensure_array_like(item.tags);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let tag = each_array[$$index];
			Tag($$renderer, { label: tag });
		}
		$$renderer.push(`<!--]--></div></div></article>`);
	});
}
//#endregion
//#region src/lib/components/CaseCard.svelte
function CaseCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { item } = $$props;
		const iconMap = {
			"layout-board": Layout_board,
			"drag-drop": Drag_drop,
			"shopping-cart": Shopping_cart,
			"report-analytics": Report_analytics
		};
		const Icon = derived(() => iconMap[item.iconKey] ?? Layout_board);
		$$renderer.push(`<article class="case-card svelte-3pufga"><div class="card-top svelte-3pufga"><div class="title-block svelte-3pufga"><h3 class="svelte-3pufga">${escape_html(item.title)}</h3> <span class="subtitle svelte-3pufga">${escape_html(item.subtitle)}</span></div> <span class="icon-badge svelte-3pufga" aria-hidden="true">`);
		if (Icon()) {
			$$renderer.push("<!--[-->");
			Icon()($$renderer, { size: 17 });
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
		$$renderer.push(`</span></div> <!--[-->`);
		const each_array = ensure_array_like(item.narrative);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let para = each_array[$$index];
			$$renderer.push(`<p class="svelte-3pufga">${escape_html(para)}</p>`);
		}
		$$renderer.push(`<!--]--> `);
		if (item.metrics) {
			$$renderer.push(`<!--[0--><div class="metrics-grid svelte-3pufga"><!--[-->`);
			const each_array_1 = ensure_array_like(item.metrics);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let m = each_array_1[$$index_1];
				$$renderer.push(`<div class="metric svelte-3pufga"><span class="metric-value svelte-3pufga">${escape_html(m.value)}</span> <span class="metric-label svelte-3pufga">${escape_html(m.label)}</span></div>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="card-footer svelte-3pufga"><div class="tags svelte-3pufga"><!--[-->`);
		const each_array_2 = ensure_array_like(item.tech);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let t = each_array_2[$$index_2];
			Tag($$renderer, { label: t });
		}
		$$renderer.push(`<!--]--></div> `);
		if (item.link) $$renderer.push(`<!--[0--><a${attr("href", item.link)} target="_blank" rel="noreferrer" class="ext-link svelte-3pufga">View →</a>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></article>`);
	});
}
//#endregion
//#region src/lib/components/SkillGroup.svelte
function SkillGroup($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { group } = $$props;
		$$renderer.push(`<div class="skill-card svelte-1pd2ops"><span class="group-label svelte-1pd2ops">${escape_html(group.label)}</span> <div class="tags svelte-1pd2ops"><!--[-->`);
		const each_array = ensure_array_like(group.items);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			Tag($$renderer, { label: item });
		}
		$$renderer.push(`<!--]--></div></div>`);
	});
}
//#endregion
//#region src/lib/components/LinkCard.svelte
function LinkCard($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { link } = $$props;
		const iconMap = {
			"building-bank": Building_bank,
			"terminal-2": Terminal_2,
			article: Article
		};
		const Icon = derived(() => iconMap[link.iconKey] ?? Article);
		$$renderer.push(`<a${attr("href", link.url)} class="link-card svelte-1qocsni" target="_blank" rel="noreferrer"><span class="icon-badge svelte-1qocsni" aria-hidden="true">`);
		if (Icon()) {
			$$renderer.push("<!--[-->");
			Icon()($$renderer, { size: 17 });
			$$renderer.push("<!--]-->");
		} else {
			$$renderer.push("<!--[!-->");
			$$renderer.push("<!--]-->");
		}
		$$renderer.push(`</span> <span class="card-title svelte-1qocsni">${escape_html(link.title)}</span> <span class="card-desc svelte-1qocsni">${escape_html(link.description)}</span> <span class="cta svelte-1qocsni">${escape_html(link.cta)}</span></a>`);
	});
}
//#endregion
//#region src/lib/components/Footer.svelte
function Footer($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const year = (/* @__PURE__ */ new Date()).getFullYear();
		$$renderer.push(`<footer class="site-footer svelte-jz8lnl"><div class="inner container svelte-jz8lnl"><span class="copy svelte-jz8lnl">© ${escape_html(year)} ${escape_html(identity.name)} · ${escape_html(identity.location)}</span> <nav class="links svelte-jz8lnl" aria-label="Footer navigation"><a${attr("href", identity.github)} target="_blank" rel="noreferrer" class="svelte-jz8lnl">GitHub</a> <a${attr("href", identity.linkedin)} target="_blank" rel="noreferrer" class="svelte-jz8lnl">LinkedIn</a> <a${attr("href", identity.devto)} target="_blank" rel="noreferrer" class="svelte-jz8lnl">Dev.to</a> <a${attr("href", identity.codewars)} target="_blank" rel="noreferrer" class="svelte-jz8lnl">Codewars</a></nav></div></footer>`);
	});
}
//#endregion
//#region src/lib/data/experience.ts
var experience = [{
	company: "IdeaScale",
	title: "Software Engineer",
	dates: "Feb 2024 — Present",
	location: "Dhaka",
	description: "Built and shipped three new report types (Snapshot, Journey, and Stage History) in the Reporting app. Designed and shipped a UI revamp for the Outcomes app — cleaner navigation, search, and a less cluttered layout. Also handle Kotlin backend work across products.",
	tags: [
		"React",
		"TypeScript",
		"React Query",
		"Vite",
		"Kotlin · Micronaut"
	]
}, {
	company: "Prolific InfoTech",
	title: "Front-end Developer",
	dates: "Dec 2021 — Jan 2024",
	location: "Dhaka",
	description: "Worked on three products: a no-code website builder, an e-commerce storefront and an internal ticket system. Also spent a good chunk of time mentoring interns on HTML, CSS and JavaScript.",
	tags: [
		"React",
		"Next.js",
		"Redux Toolkit",
		"Jest · RTL"
	]
}];
//#endregion
//#region src/lib/data/work.ts
var work = [
	{
		title: "IdeaScale Whiteboard",
		subtitle: "Collaborative canvas · IdeaScale",
		iconKey: "layout-board",
		narrative: ["Boards got sluggish once there were a few thousand elements on them, and a 3.9 MB bundle made the first load rough. I spent a while profiling, reworked selection and dragging so they stop doing full-tree work, then split the bundle by route and feature.", "I also built the frontend API layer with React Query caching, a drag-and-drop task manager module, and a handful of shared components and hooks the team still uses."],
		metrics: [
			{
				value: "3.9 MB → 1 MB",
				label: "Bundle, via code splitting"
			},
			{
				value: "−54%",
				label: "Selection time on large boards"
			},
			{
				value: "+25%",
				label: "LCP, CLS and INP scores"
			},
			{
				value: "Passed",
				label: "IBM accessibility check"
			}
		],
		tech: [
			"React",
			"TypeScript",
			"React Query",
			"Performance"
		],
		link: "https://ideascale.com"
	},
	{
		title: "IdeaScale Reporting",
		subtitle: "Feature area · IdeaScale",
		iconKey: "report-analytics",
		narrative: ["Owned the Reporting feature area through 2026, building three new report types — Snapshot, Journey, and Stage History — from scratch. Each involved designing the configuration UI, wiring up data fetching, and shipping iterative improvements based on team and user feedback.", "Also upgraded the build toolchain to Vite 8, removed Reactstrap in favor of custom components, centralized API error handling across the app, and migrated the icon system — reducing maintenance burden across the codebase. Teams now have purpose-built views — snapshot comparisons, idea journey flows, and stage history breakdowns — that didn't exist in the product before."],
		tech: [
			"React",
			"TypeScript",
			"React Query",
			"Vite"
		],
		link: "https://ideascale.com"
	},
	{
		title: "Prolific Cloud",
		subtitle: "No-code website builder · Prolific InfoTech",
		iconKey: "drag-drop",
		narrative: ["Users kept asking for blocks the builder didn't ship with. I built six of them: an image gallery, a carousel, an HTML/CSS/JS editor, an icon library and a couple more, each configurable from the builder panel.", "Drag and drop was the messy part — nested blocks, reordering, undo. Moving all of that state into Redux made the interactions predictable and the editor noticeably less janky."],
		tech: [
			"React",
			"Redux",
			"SEO"
		]
	},
	{
		title: "Gift Your Town",
		subtitle: "E-commerce · Prolific InfoTech",
		iconKey: "shopping-cart",
		narrative: ["A client-rendered React storefront that search engines struggled with and shoppers waited on. We moved it to Next.js piece by piece — routes first and then data fetching — so nobody had to stop shipping while it happened.", "Wired up 20+ REST endpoints with Axios alongside the backend team, and kept fixing bugs and adding features the whole way through."],
		tech: [
			"Next.js",
			"React",
			"Axios"
		],
		link: "https://giftyourtown.com"
	}
];
//#endregion
//#region src/lib/data/skills.ts
var skills = [
	{
		label: "Frontend",
		items: [
			"TypeScript",
			"JavaScript",
			"React",
			"Next.js",
			"HTML",
			"CSS",
			"Accessibility"
		]
	},
	{
		label: "State and data",
		items: [
			"Redux Toolkit",
			"Zustand",
			"React Query",
			"REST"
		]
	},
	{
		label: "Backend",
		items: [
			"Kotlin",
			"Micronaut",
			"Node.js",
			"Express",
			"PostgreSQL",
			"SQL"
		]
	},
	{
		label: "Styling, testing, and tools",
		items: [
			"Tailwind CSS",
			"Sass",
			"Chakra UI",
			"Jest",
			"RTL",
			"Turborepo",
			"Git",
			"GitHub",
			"GitLab",
			"Claude Code",
			"Codex"
		]
	}
];
//#endregion
//#region src/lib/data/links.ts
var practiceLinks = [
	{
		title: "Fincore",
		description: "A banking API I'm building to get the backend fundamentals down properly. Accounts, ledgers, transfers.",
		url: "https://github.com/RakibRahman/fincore-api",
		cta: "View on GitHub →",
		iconKey: "building-bank"
	},
	{
		title: "Codewars",
		description: "Katas in JavaScript and TypeScript. A cheap way to stay sharp on algorithms when the day job is mostly UI.",
		url: "https://www.codewars.com/users/RakibRahman",
		cta: "View profile →",
		iconKey: "terminal-2"
	},
	{
		title: "Writing on dev.to",
		description: "Notes on JavaScript fundamentals, React patterns and SOLID, usually written up after I've had to explain something twice.",
		url: "https://dev.to/rakibrahman",
		cta: "Read articles →",
		iconKey: "article"
	}
];
//#endregion
//#region src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		Nav($$renderer, {});
		$$renderer.push(`<!----> <main id="top" class="svelte-1uha8ag"><div class="container">`);
		Hero($$renderer, {});
		$$renderer.push(`<!----> `);
		Section($$renderer, {
			id: "experience",
			title: "Experience",
			subtitle: "2021 — present",
			children: ($$renderer) => {
				$$renderer.push(`<!--[-->`);
				const each_array = ensure_array_like(experience);
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let item = each_array[$$index];
					RoleRow($$renderer, { item });
				}
				$$renderer.push(`<!--]-->`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Section($$renderer, {
			id: "work",
			title: "Selected work",
			subtitle: "Four projects and what I actually did on them",
			children: ($$renderer) => {
				$$renderer.push(`<div class="case-grid svelte-1uha8ag"><!--[-->`);
				const each_array_1 = ensure_array_like(work);
				for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
					let item = each_array_1[$$index_1];
					CaseCard($$renderer, { item });
				}
				$$renderer.push(`<!--]--></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Section($$renderer, {
			id: "skills",
			title: "Skills",
			subtitle: "Strongest on the frontend, catching up on the rest",
			children: ($$renderer) => {
				$$renderer.push(`<div class="skills-grid svelte-1uha8ag"><!--[-->`);
				const each_array_2 = ensure_array_like(skills);
				for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
					let group = each_array_2[$$index_2];
					SkillGroup($$renderer, { group });
				}
				$$renderer.push(`<!--]--></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> `);
		Section($$renderer, {
			id: "open-source",
			title: "Open source & practice",
			subtitle: "Side projects, katas and the odd blog post",
			children: ($$renderer) => {
				$$renderer.push(`<div class="link-grid svelte-1uha8ag"><!--[-->`);
				const each_array_3 = ensure_array_like(practiceLinks);
				for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
					let link = each_array_3[$$index_3];
					LinkCard($$renderer, { link });
				}
				$$renderer.push(`<!--]--></div>`);
			},
			$$slots: { default: true }
		});
		$$renderer.push(`<!----> <section class="contact-section svelte-1uha8ag" aria-labelledby="contact-heading"><div class="contact-inner svelte-1uha8ag"><div class="contact-text svelte-1uha8ag"><h2 id="contact-heading" class="svelte-1uha8ag">Let's talk</h2> <p class="svelte-1uha8ag">Happy to talk about frontend performance, accessibility, or whatever you're building. I'm
						in Dhaka and work with teams across most time zones.</p></div> <div class="contact-actions svelte-1uha8ag"><a${attr("href", `mailto:${identity.email}`)} class="btn-filled svelte-1uha8ag">`);
		Mail($$renderer, { size: 15 });
		$$renderer.push(`<!----> Email</a> <a${attr("href", identity.linkedin)} target="_blank" rel="noreferrer" class="btn-outlined svelte-1uha8ag">`);
		Brand_linkedin($$renderer, { size: 15 });
		$$renderer.push(`<!----> LinkedIn</a></div></div></section></div></main> `);
		Footer($$renderer, {});
		$$renderer.push(`<!---->`);
	});
}
//#endregion
export { _page as default };
