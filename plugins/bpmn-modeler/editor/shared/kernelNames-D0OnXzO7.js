import { Nt as EDITING_LOCK_SERVICE, Xt as _defineProperty } from "./editorLayout-DwEW11zY.js";
import { L as SURFACE_MODE_SERVICE, n as DIAGRAM_TEXT_GUARD } from "../bpmn/main.js";
// ../../libs/modeler-types/src/surface/domain/diagramPatched.ts
var DIAGRAM_PATCHED = "diagram.patched";
// ../../packages/bpmn-modeler/src/kernel/domain/diagramReloadsName.ts
var DIAGRAM_RELOADS = "diagramReloads";
// ../../packages/bpmn-modeler/src/kernel/domain/moddlePackages.ts
var BPMN_JS_MODDLE_PACKAGES = [
	{
		prefix: "bpmn",
		uri: "http://www.omg.org/spec/BPMN/20100524/MODEL"
	},
	{
		prefix: "bpmndi",
		uri: "http://www.omg.org/spec/BPMN/20100524/DI"
	},
	{
		prefix: "dc",
		uri: "http://www.omg.org/spec/DD/20100524/DC"
	},
	{
		prefix: "di",
		uri: "http://www.omg.org/spec/DD/20100524/DI"
	},
	{
		prefix: "bioc",
		uri: "http://bpmn.io/schema/bpmn/biocolor/1.0"
	},
	{
		prefix: "color",
		uri: "http://www.omg.org/spec/BPMN/non-normative/color/1.0"
	}
];
// ../../packages/bpmn-modeler/src/kernel/domain/featureMerge.ts
var NOT_A_FEATURE = "is not a BpmnFeature: it needs an id and a modules array";
var DIDI_KEYS = new Set([
	"__init__",
	"__depends__",
	"__exports__",
	"__modules__"
]);
var RESERVED_CONFIG_KEYS = [
	"container",
	"additionalModules",
	"modules",
	"moddleExtensions"
];
function isFeature(value) {
	if (typeof value !== "object" || value === null) return false;
	const { id, modules } = value;
	return typeof id === "string" && id.length > 0 && Array.isArray(modules);
}
function labelOf(value, fallback) {
	const id = value?.id;
	return typeof id === "string" && id.length > 0 ? id : fallback;
}
function reasonText(reason) {
	return reason instanceof Error ? reason.message : String(reason);
}
function settleFeatures(builtIns, plugins) {
	const loadedBuiltIns = [];
	for (const [index, outcome] of builtIns.entries()) {
		const position = `feature #${index + 1}`;
		if (outcome.status === "rejected") return {
			kind: "failed",
			feature: position,
			problem: "failed to load",
			reason: outcome.reason
		};
		if (!isFeature(outcome.value)) return {
			kind: "failed",
			feature: labelOf(outcome.value, position),
			problem: NOT_A_FEATURE
		};
		loadedBuiltIns.push(outcome.value);
	}
	const loadedPlugins = [];
	const droppedPlugins = [];
	for (const [index, outcome] of plugins.entries()) {
		const position = `plugin #${index + 1}`;
		if (outcome.status === "rejected") droppedPlugins.push({
			feature: position,
			problem: `failed to load: ${reasonText(outcome.reason)}`
		});
		else if (isFeature(outcome.value)) loadedPlugins.push(outcome.value);
		else droppedPlugins.push({
			feature: labelOf(outcome.value, position),
			problem: NOT_A_FEATURE
		});
	}
	return {
		kind: "loaded",
		builtIns: loadedBuiltIns,
		plugins: loadedPlugins,
		droppedPlugins
	};
}
function providedNames(modules, seen = new Set()) {
	return modules.flatMap((module) => {
		if (typeof module !== "object" || module === null || seen.has(module)) return [];
		seen.add(module);
		const own = Object.keys(module).filter((key) => !DIDI_KEYS.has(key));
		const dependencies = module.__depends__;
		return [...providedNames(Array.isArray(dependencies) ? dependencies : [], seen), ...own];
	});
}
function moddlePrefixOf(key, extension) {
	const prefix = extension.prefix;
	return typeof prefix === "string" ? prefix : key;
}
var ModdleOwners = class {
	constructor(builtIns) {
		_defineProperty(this, "owners", new Map());
		const held = new Map(BPMN_JS_MODDLE_PACKAGES.map(({ prefix, uri }) => [prefix, {
			uri,
			owner: "bpmn-js"
		}]));
		for (const feature of builtIns) for (const [key, extension] of Object.entries(feature.moddleExtensions ?? {})) {
			const { uri } = extension;
			held.set(moddlePrefixOf(key, extension), {
				uri: typeof uri === "string" ? uri : void 0,
				owner: `the built-in "${feature.id}"`
			});
		}
		for (const [prefix, { uri, owner }] of held) {
			this.owners.set(prefix, owner);
			if (uri !== void 0) this.owners.set(uri, owner);
		}
	}
	problemOf(plugin) {
		const own = new Set();
		for (const [key, extension] of Object.entries(plugin.moddleExtensions ?? {})) {
			const { prefix, uri } = extension;
			if (typeof prefix !== "string" || typeof uri !== "string") return `lists the moddle package "${key}" without a prefix and a URI`;
			const claims = [{
				kind: "prefix",
				verb: "replaces",
				value: prefix
			}, {
				kind: "URI",
				verb: "reuses",
				value: uri
			}];
			for (const { kind, verb, value } of claims) {
				const owner = this.owners.get(value);
				if (owner !== void 0) return `${verb} the moddle ${kind} "${value}" of ${owner}`;
				if (own.has(value)) return `lists the moddle ${kind} "${value}" twice`;
			}
			own.add(prefix).add(uri);
		}
	}
	claim(plugin) {
		for (const extension of Object.values(plugin.moddleExtensions ?? {})) {
			const { prefix, uri } = extension;
			this.owners.set(prefix, `the plugin "${plugin.id}"`);
			this.owners.set(uri, `the plugin "${plugin.id}"`);
		}
	}
};
function ownProblem(feature, reservedNames) {
	const reserved = providedNames(feature.modules).find((name) => reservedNames.includes(name));
	if (reserved !== void 0) return `provides "${reserved}", which the kernel owns`;
	const configKey = Object.keys(feature.config ?? {}).find((key) => RESERVED_CONFIG_KEYS.includes(key));
	return configKey === void 0 ? void 0 : `sets config "${configKey}", which the kernel owns`;
}
function missingRequirement(feature, provided) {
	const missing = (feature.requires ?? []).find((name) => !provided.has(name));
	return missing === void 0 ? void 0 : `requires "${missing}", which no feature provides`;
}
function namesOf(features, kernelNames) {
	return new Set([...kernelNames, ...features.flatMap(({ modules }) => providedNames(modules))]);
}
function builtInProblem(builtIns, { kernelNames, reservedNames }) {
	const provided = namesOf(builtIns, kernelNames);
	for (const feature of builtIns) {
		const problem = ownProblem(feature, reservedNames) ?? missingRequirement(feature, provided);
		if (problem !== void 0) return {
			kind: "failed",
			feature: feature.id,
			problem
		};
	}
}
function dropping(dropped, problemOf) {
	return (plugin) => {
		const problem = problemOf(plugin);
		if (problem !== void 0) dropped.push({
			feature: plugin.id,
			problem
		});
		return problem === void 0;
	};
}
function withRequirementsMet(builtIns, plugins, kernelNames, dropped) {
	let kept = [...plugins];
	for (;;) {
		const provided = namesOf([...builtIns, ...kept], kernelNames);
		const next = kept.filter(dropping(dropped, (plugin) => missingRequirement(plugin, provided)));
		if (next.length === kept.length) return kept;
		kept = next;
	}
}
function keptPlugins(builtIns, plugins, vocabulary) {
	const dropped = [];
	const required = withRequirementsMet(builtIns, plugins.filter(dropping(dropped, (plugin) => ownProblem(plugin, vocabulary.reservedNames))), vocabulary.kernelNames, dropped);
	const owners = new ModdleOwners(builtIns);
	return {
		kept: withRequirementsMet(builtIns, required.filter(dropping(dropped, (plugin) => {
			const problem = owners.problemOf(plugin);
			if (problem === void 0) owners.claim(plugin);
			return problem;
		})), vocabulary.kernelNames, dropped),
		dropped
	};
}
function isPlainObject(value) {
	if (typeof value !== "object" || value === null) return false;
	const prototype = Object.getPrototypeOf(value);
	return prototype === Object.prototype || prototype === null;
}
function mergeConfig(target, source) {
	const result = { ...target };
	for (const [key, value] of Object.entries(source)) {
		if (value === void 0) continue;
		const current = result[key];
		result[key] = isPlainObject(current) && isPlainObject(value) ? mergeConfig(current, value) : value;
	}
	return result;
}
function mergeModdle(features) {
	const byPrefix = {};
	for (const feature of features) for (const [key, extension] of Object.entries(feature.moddleExtensions ?? {})) byPrefix[moddlePrefixOf(key, extension)] = extension;
	return byPrefix;
}
function mergeFeatures(builtIns, plugins, vocabulary) {
	const failed = builtInProblem(builtIns, vocabulary);
	if (failed) return failed;
	const { kept, dropped } = keptPlugins(builtIns, plugins, vocabulary);
	const features = [...builtIns, ...kept];
	return {
		kind: "merged",
		modules: features.flatMap(({ modules }) => modules),
		moddleExtensions: mergeModdle(features),
		config: features.reduce((config, feature) => mergeConfig(config, feature.config ?? {}), {}),
		droppedPlugins: dropped
	};
}
// ../../packages/bpmn-modeler/src/kernel/domain/kernelNames.ts
var SURFACE_ROOTS = "surfaceRoots";
var DEBOUNCE_INPUT = "debounceInput";
var DIAGRAM_TEMPLATE = "diagramTemplate";
var BOTTOM_LEFT_CORNER = "bottomLeftCorner";
var BOTTOM_RIGHT_CORNER = "bottomRightCorner";
var RESERVED_KERNEL_NAMES = [
	SURFACE_MODE_SERVICE,
	EDITING_LOCK_SERVICE,
	DIAGRAM_TEXT_GUARD,
	DIAGRAM_RELOADS,
	SURFACE_ROOTS,
	BOTTOM_LEFT_CORNER,
	BOTTOM_RIGHT_CORNER
];
function kernelVocabularyOf(kernelModules) {
	return {
		kernelNames: providedNames(kernelModules),
		reservedNames: RESERVED_KERNEL_NAMES
	};
}
var BOTTOM_LEFT_CORNER_TEXTS = { label: "Canvas tools" };
export { DIAGRAM_TEMPLATE as a, mergeFeatures as c, BPMN_JS_MODDLE_PACKAGES as d, DIAGRAM_RELOADS as f, DEBOUNCE_INPUT as i, moddlePrefixOf as l, BOTTOM_LEFT_CORNER_TEXTS as n, SURFACE_ROOTS as o, DIAGRAM_PATCHED as p, BOTTOM_RIGHT_CORNER as r, kernelVocabularyOf as s, BOTTOM_LEFT_CORNER as t, settleFeatures as u };
