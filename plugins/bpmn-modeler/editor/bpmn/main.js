const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["../shared/lint-BNBVdr2l.js","../shared/rolldown-runtime-IU03mCrw.js","../shared/editorLayout-DwEW11zY.js","../shared/editorLayout-DTXAMxdB.css","../shared/EscapeUtil-nv3XXMsT.js","../shared/kernelNames-D0OnXzO7.js","../shared/dist-Bw4AHBI7.js","../shared/lintNames-Cfd_sm2v.js","../shared/lint-DWEYstAp.css","../shared/viewFeatures-DM6OSHC9.js","../shared/callerFeature-CsSX69rb.js","../shared/preact.module-ChoaHxIL.js","../shared/neutralPanelFeature-CV4C95yw.js","../shared/index.esm-D__dXUFh.js","../shared/flushableDebounceInput-DAsnknby.js","../shared/designFeatures-dfS5cHtU.js","../shared/lintFeature-CfRHIjPe.js","../shared/clipboard-CEAaj-pT.js","../shared/lintFeature-Dn72QXNU.css","../shared/designFeatures-mA0cAGQ7.css","../shared/implementFeatures-BvRN7xPl.js"])))=>i.map(i=>d[i]);
import { J as some, Mt as EDITING_LOCK_REFUSED, Nt as EDITING_LOCK_SERVICE, Tt as isBlankDocument, Xt as _defineProperty, Yt as i18n, a as openOrcaSession, c as isLabel, d as ReadOnlyCanvas, f as createElement, h as installZoomKeyGuard, i as followOrcaTheme, j as init_dist, jt as EDITING_LOCK_CHANGED, m as unreadableCauseOf, n as syncDocument, o as orcaLanguage, p as emptyDocument, qt as extras, r as currentOrcaTheme, t as mountEditorLayout, u as applyPageThemeScope, v as assign } from "../shared/editorLayout-DwEW11zY.js";
// ../../libs/modeler-types/src/engine/domain/engine.ts
var ENGINES = ["c7", "c8"];
function isEngine(value) {
	return ENGINES.includes(value);
}
var ENGINE_LABEL = {
	c7: "Camunda 7",
	c8: "Camunda 8"
};
var ENGINE_EXECUTION_PLATFORM = {
	c7: "Camunda Platform",
	c8: "Camunda Cloud"
};
var MODELER_NAMESPACE_URI = "http://camunda.org/schema/modeler/1.0";
var MODELER_DEFAULT_PREFIX = "modeler";
var BYTE_ORDER_MARK = "﻿";
function detectEngine(xml) {
	const attributes = readDefinitionsStartTag(xml)?.attributes;
	if (!attributes) return;
	const names = executionPlatformAttributeNames(attributes);
	const executionPlatform = attributes.find((attribute) => attribute.name === names.platform)?.value;
	if (executionPlatform !== void 0) {
		for (const engine of Object.keys(ENGINE_EXECUTION_PLATFORM)) if (executionPlatform === ENGINE_EXECUTION_PLATFORM[engine]) return engine;
	}
	const versionMatch = (attributes.find((attribute) => attribute.name === names.version)?.value)?.match(/^([78])\./);
	if (versionMatch) return versionMatch[1] === "7" ? "c7" : "c8";
}
var ENGINE_NAMESPACE = {
	c7: {
		prefix: "camunda",
		uri: "http://camunda.org/schema/1.0/bpmn"
	},
	c8: {
		prefix: "zeebe",
		uri: "http://camunda.org/schema/zeebe/1.0"
	}
};
function detectEngineWithNamespaceFallback(xml) {
	const detected = detectEngine(xml);
	if (detected !== void 0) return detected;
	const namespaceUris = (readDefinitionsStartTag(xml)?.attributes ?? []).filter(({ name }) => name.startsWith("xmlns:")).map(({ value }) => value);
	return ENGINES.find((engine) => namespaceUris.includes(ENGINE_NAMESPACE[engine].uri));
}
function executionPlatformAttributeNames(attributes) {
	const binding = attributes.find(({ name, value }) => name.startsWith("xmlns:") && value === "http://camunda.org/schema/modeler/1.0");
	const prefix = binding ? binding.name.slice(6) : MODELER_DEFAULT_PREFIX;
	return {
		namespace: `xmlns:${prefix}`,
		platform: `${prefix}:executionPlatform`,
		version: `${prefix}:executionPlatformVersion`
	};
}
function readDefinitionsStartTag(xml) {
	const tagStart = findRootTagStart(xml);
	if (tagStart === void 0) return;
	const startTag = readStartTag(xml, tagStart);
	return startTag && localName(startTag.name) === "definitions" ? startTag : void 0;
}
function readStartTag(xml, tagStart) {
	let cursor = tagStart + 1;
	const nameMatch = /^[^\s/>]+/.exec(xml.slice(cursor));
	if (!nameMatch) return;
	const name = nameMatch[0];
	cursor += name.length;
	const attributes = [];
	let attributesEnd = cursor;
	while (cursor < xml.length) {
		while (cursor < xml.length && isWhitespace(xml[cursor])) cursor++;
		if (cursor >= xml.length) return;
		const char = xml[cursor];
		if (char === ">") return {
			name,
			attributes,
			attributesEnd
		};
		if (char === "/") return xml[cursor + 1] === ">" ? {
			name,
			attributes,
			attributesEnd
		} : void 0;
		const attributeStart = cursor;
		const attributeNameMatch = /^[^\s=/>]+/.exec(xml.slice(cursor));
		if (!attributeNameMatch) return;
		const attributeName = attributeNameMatch[0];
		cursor += attributeName.length;
		while (cursor < xml.length && isWhitespace(xml[cursor])) cursor++;
		if (xml[cursor] !== "=") return;
		cursor++;
		while (cursor < xml.length && isWhitespace(xml[cursor])) cursor++;
		const quote = xml[cursor];
		if (quote !== "\"" && quote !== "'") return;
		const valueEnd = xml.indexOf(quote, cursor + 1);
		if (valueEnd === -1) return;
		attributesEnd = valueEnd + 1;
		attributes.push({
			name: attributeName,
			value: xml.slice(cursor + 1, valueEnd),
			start: attributeStart,
			end: attributesEnd
		});
		cursor = attributesEnd;
	}
}
function findRootTagStart(xml) {
	let cursor = xml.startsWith(BYTE_ORDER_MARK) ? 1 : 0;
	while (cursor < xml.length) {
		while (cursor < xml.length && isWhitespace(xml[cursor])) cursor++;
		if (cursor >= xml.length || xml[cursor] !== "<") return;
		if (xml.startsWith("<!--", cursor)) {
			const end = xml.indexOf("-->", cursor + 4);
			if (end === -1) return;
			cursor = end + 3;
		} else if (xml.startsWith("<![CDATA[", cursor)) {
			const end = xml.indexOf("]]>", cursor + 9);
			if (end === -1) return;
			cursor = end + 3;
		} else if (xml.startsWith("<?", cursor)) {
			const end = xml.indexOf("?>", cursor + 2);
			if (end === -1) return;
			cursor = end + 2;
		} else if (xml.startsWith("<!", cursor)) {
			const end = skipDoctype(xml, cursor);
			if (end === void 0) return;
			cursor = end;
		} else return cursor;
	}
}
function skipDoctype(xml, start) {
	let cursor = start + 2;
	while (cursor < xml.length) {
		const char = xml[cursor];
		if (char === "[") {
			const subsetEnd = xml.indexOf("]", cursor + 1);
			if (subsetEnd === -1) return;
			cursor = subsetEnd + 1;
		} else if (char === ">") return cursor + 1;
		else cursor++;
	}
}
function localName(qualifiedName) {
	const colon = qualifiedName.indexOf(":");
	return colon === -1 ? qualifiedName : qualifiedName.slice(colon + 1);
}
function isWhitespace(char) {
	return char === " " || char === "	" || char === "\n" || char === "\r";
}
// ../../libs/modeler-types/src/engine/domain/engineSwitch.ts
function engineSwitchFor(surfaceEngine, textEngine, textReadable) {
	if (textEngine === surfaceEngine) return "keep";
	if (textReadable === void 0) return "checkReadable";
	return textReadable ? "switch" : "keep";
}
// ../../libs/modeler-types/src/surface/domain/surfaceMode.ts
var SURFACE_MODES = [
	"view",
	"design",
	"implement"
];
var SURFACE_MODE_CHANGED = "surface.mode.changed";
var SURFACE_MODE_SERVICE = "surfaceMode";
var ENGINE_NEUTRAL = {
	engineProperties: false,
	elementTemplates: false,
	engineLintRules: false
};
var SURFACE_MODE_CAPABILITIES = {
	view: ENGINE_NEUTRAL,
	design: ENGINE_NEUTRAL,
	implement: {
		engineProperties: true,
		elementTemplates: true,
		engineLintRules: true
	}
};
function surfaceModeSupports(mode, capability) {
	return SURFACE_MODE_CAPABILITIES[mode][capability];
}
function parseEditableMode(setting) {
	return setting === "implement" ? "implement" : "design";
}
function isModeAvailable(mode, engine) {
	return mode === "implement" ? engine !== void 0 : true;
}
function defaultMode(engine, available = SURFACE_MODES) {
	const has = (mode) => available.includes(mode);
	if (engine !== void 0 && has("implement")) return "implement";
	if (has("design")) return "design";
	if (has("view")) return "view";
	return available[0] ?? "design";
}
function resolveInitialMode(requested, engine, available = SURFACE_MODES) {
	if (requested !== null && SURFACE_MODES.includes(requested) && available.includes(requested) && isModeAvailable(requested, engine)) return requested;
	return defaultMode(engine, available);
}
function planTransition(from, to, engine) {
	if (from === to) return "none";
	if (from !== "view" && to !== "view" && engine !== void 0) return "toggle";
	return "recreate";
}
// ../../node_modules/lucide/dist/esm/icons/circle-x.mjs
/**
* @license lucide v1.87.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleX = [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10"
	}],
	["path", { d: "m15 9-6 6" }],
	["path", { d: "m9 9 6 6" }]
];
// ../../libs/editor-chrome/src/document/adapter/in/readOnlyBanner.ts
var READ_ONLY_SHOWN_ATTRIBUTE = "data-read-only-shown";
function mountReadOnlyBanner(host, translate) {
	host.classList.add("read-only-host");
	const announcer = document.createElement("div");
	announcer.className = "read-only-announcer";
	announcer.setAttribute("aria-live", "polite");
	host.appendChild(announcer);
	let banner;
	let returned = "";
	return {
		show(texts) {
			returned = texts.returned;
			announcer.textContent = "";
			if (banner) {
				banner.text.textContent = translate(texts.message);
				return;
			}
			const box = document.createElement("div");
			box.className = "read-only-banner";
			box.setAttribute("role", "alert");
			const text = document.createElement("span");
			text.textContent = translate(texts.message);
			box.append(createElement(CircleX, {
				"width": 16,
				"height": 16,
				"stroke-width": 2.5,
				"aria-hidden": "true",
				"class": "read-only-banner-icon"
			}), text);
			banner = {
				box,
				text
			};
			host.appendChild(box);
			host.setAttribute(READ_ONLY_SHOWN_ATTRIBUTE, "");
		},
		hide(announceReturn) {
			banner?.box.remove();
			banner = void 0;
			host.removeAttribute(READ_ONLY_SHOWN_ATTRIBUTE);
			if (announceReturn) announcer.textContent = translate(returned);
		}
	};
}
// ../../node_modules/bpmn-js/lib/util/ModelUtil.js
init_dist();
function is(element, type) {
	var bo = getBusinessObject(element);
	return bo && typeof bo.$instanceOf === "function" && bo.$instanceOf(type);
}
function isAny(element, types) {
	return some(types, function(t) {
		return is(element, t);
	});
}
function getBusinessObject(element) {
	return element && element.businessObject || element;
}
function getDi(element) {
	return element && element.di;
}
// ../../node_modules/bpmn-js/lib/util/LabelUtil.js
init_dist();
var DEFAULT_LABEL_SIZE = {
	width: 90,
	height: 20
};
function isLabelExternal(semantic) {
	return is(semantic, "bpmn:Event") || is(semantic, "bpmn:Gateway") || is(semantic, "bpmn:DataStoreReference") || is(semantic, "bpmn:DataObjectReference") || is(semantic, "bpmn:DataInput") || is(semantic, "bpmn:DataOutput") || is(semantic, "bpmn:SequenceFlow") || is(semantic, "bpmn:MessageFlow") || is(semantic, "bpmn:Group");
}
function hasExternalLabel(element) {
	return isLabel(element.label);
}
function getFlowLabelPosition(waypoints) {
	var mid = waypoints.length / 2 - 1;
	var first = waypoints[Math.floor(mid)];
	var second = waypoints[Math.ceil(mid + .01)];
	var position = getWaypointsMid(waypoints);
	var angle = Math.atan((second.y - first.y) / (second.x - first.x));
	var x = position.x, y = position.y;
	if (Math.abs(angle) < Math.PI / 2) y -= 15;
	else x += 15;
	return {
		x,
		y
	};
}
function getWaypointsMid(waypoints) {
	var mid = waypoints.length / 2 - 1;
	var first = waypoints[Math.floor(mid)];
	var second = waypoints[Math.ceil(mid + .01)];
	return {
		x: first.x + (second.x - first.x) / 2,
		y: first.y + (second.y - first.y) / 2
	};
}
function getExternalLabelMid(element) {
	if (element.waypoints) return getFlowLabelPosition(element.waypoints);
	else if (is(element, "bpmn:Group")) return {
		x: element.x + element.width / 2,
		y: element.y + DEFAULT_LABEL_SIZE.height / 2
	};
	else return {
		x: element.x + element.width / 2,
		y: element.y + element.height + DEFAULT_LABEL_SIZE.height / 2
	};
}
function getExternalLabelBounds(di, element) {
	var mid, size, bounds, label = di.label;
	if (label && label.bounds) {
		bounds = label.bounds;
		size = {
			width: bounds.width,
			height: bounds.height
		};
		mid = {
			x: bounds.x + bounds.width / 2,
			y: bounds.y + bounds.height / 2
		};
	} else {
		mid = getExternalLabelMid(element);
		size = DEFAULT_LABEL_SIZE;
	}
	return assign({
		x: mid.x - size.width / 2,
		y: mid.y - size.height / 2
	}, size);
}
function getLabelAttr(semantic) {
	if (is(semantic, "bpmn:FlowElement") || is(semantic, "bpmn:Participant") || is(semantic, "bpmn:Lane") || is(semantic, "bpmn:SequenceFlow") || is(semantic, "bpmn:MessageFlow") || is(semantic, "bpmn:DataInput") || is(semantic, "bpmn:DataOutput")) return "name";
	if (is(semantic, "bpmn:TextAnnotation")) return "text";
	if (is(semantic, "bpmn:Group")) return "categoryValueRef";
}
function getCategoryValue(semantic) {
	var categoryValueRef = semantic["categoryValueRef"];
	if (!categoryValueRef) return "";
	return categoryValueRef.value || "";
}
function getLabel(element) {
	var semantic = element.businessObject, attr = getLabelAttr(semantic);
	if (attr) {
		if (attr === "categoryValueRef") return getCategoryValue(semantic);
		return semantic[attr] || "";
	}
}
function setLabel(element, text) {
	var semantic = element.businessObject, attr = getLabelAttr(semantic);
	if (attr) {
		if (attr === "categoryValueRef") {
			if (!semantic[attr]) return element;
			semantic[attr].value = text;
		} else semantic[attr] = text;
	}
	return element;
}
function isExternalLabel(element) {
	return isLabel(element) && isLabelExternal(element.labelTarget);
}
// ../../packages/bpmn-modeler/src/kernel/domain/commandContext.ts
function asElement(value) {
	return typeof value === "object" && value !== null && typeof value.id === "string" ? value : void 0;
}
function firstOf(value) {
	return Array.isArray(value) ? value[0] : void 0;
}
function commandContextElement(context) {
	if (typeof context !== "object" || context === null) return;
	const { element, shape, connection, elements, shapes } = context;
	return asElement(element) ?? asElement(shape) ?? asElement(connection) ?? asElement(firstOf(elements)) ?? asElement(firstOf(shapes));
}
var UPDATE_LABEL = "element.updateLabel";
function typingRefusedBy(command, context, currentLabel, labelEditorOpen) {
	if (!labelEditorOpen || command !== UPDATE_LABEL || typeof context !== "object" || context === null) return { kind: "noTyping" };
	const { newLabel } = context;
	const typed = typeof newLabel === "string" ? newLabel : "";
	if (typed === (currentLabel ?? "")) return { kind: "unchangedLabel" };
	return {
		kind: "typedLabel",
		text: typed === "" ? void 0 : typed
	};
}
// ../../packages/bpmn-modeler/src/kernel/domain/lossWording.ts
var MAX_QUOTED_LENGTH = 80;
function quoted(text) {
	if (text === void 0) return;
	const line = text.replace(/\s*\n\s*/g, " ");
	return line.length > MAX_QUOTED_LENGTH ? `"${line.slice(0, 79)}…"` : `"${line}"`;
}
var FAILED = "the re-import failed";
function goneReason(elementId) {
	return `the re-imported diagram no longer has ${elementId}`;
}
function changedReason(elementId) {
	return `the re-imported diagram changed ${elementId}`;
}
// ../../packages/bpmn-modeler/src/kernel/domain/dragAcrossImport.ts
var CARRIED = {
	"shape.move": {
		words: "move of",
		holdsExistingElements: true
	},
	"connect": {
		words: "connection from",
		holdsExistingElements: true
	},
	"resize": {
		words: "resize of",
		holdsExistingElements: true
	},
	"bendpoint.move": {
		words: "bendpoint move on",
		holdsExistingElements: true
	},
	"connectionSegment.move": {
		words: "segment move on",
		holdsExistingElements: true
	},
	"spaceTool": { holdsExistingElements: true },
	"create": {
		words: "append to",
		holdsExistingElements: false
	},
	"global-connect": { holdsExistingElements: false }
};
var KEPT = new Set([
	"hand",
	"hand.move",
	"lasso",
	"lasso.selection",
	"spaceTool.selection"
]);
function isCarried(prefix) {
	return Object.hasOwn(CARRIED, prefix);
}
var HELD_ELEMENT = {
	"shape.move": (data) => data.shape,
	"connect": (data) => data.context?.start,
	"resize": (data) => data.context?.shape,
	"bendpoint.move": (data) => data.context?.connection,
	"connectionSegment.move": (data) => data.context?.connection,
	"spaceTool": () => void 0,
	"create": (data) => data.context?.source,
	"global-connect": () => void 0
};
function heldElementOf(prefix, data) {
	return isCarried(prefix) ? HELD_ELEMENT[prefix](data) : data.shape ?? data.context?.shape;
}
var HOLDS_UNKNOWN = new Set(["spaceTool", "create"]);
function elementsHeldByDrag(prefix, data) {
	if (KEPT.has(prefix)) return [];
	if (!isCarried(prefix) || HOLDS_UNKNOWN.has(prefix)) return void 0;
	const moved = prefix === "shape.move" ? data.context?.shapes : [];
	return [HELD_ELEMENT[prefix](data), ...moved ?? []].filter((element) => element !== void 0);
}
function carried(prefix) {
	return isCarried(prefix) ? CARRIED[prefix] : void 0;
}
function dragAcrossImport(prefix) {
	if (isCarried(prefix)) return {
		kind: "carry",
		prefix
	};
	return { kind: KEPT.has(prefix) ? "keep" : "end" };
}
function holdsExistingElements({ prefix, hasSource }) {
	const drag = carried(prefix);
	if (!drag) return !KEPT.has(prefix);
	return drag.holdsExistingElements || hasSource;
}
function carriedDragWords(prefix) {
	return carried(prefix)?.words;
}
function waypointGrabCarries(waypointsAtPress, liveWaypoints) {
	return waypointsAtPress === liveWaypoints;
}
function followShape(point, before, after) {
	return {
		x: point.x + (after.x ?? 0) - (before.x ?? 0),
		y: point.y + (after.y ?? 0) - (before.y ?? 0)
	};
}
function gestureReason(loss) {
	switch (loss.reason) {
		case "gone": return goneReason(loss.elementId);
		case "changed": return changedReason(loss.elementId);
		case "failed": return FAILED;
		case "unknownDrag": return "the diagram was re-imported while it ran";
	}
}
function gestureWarning(loss) {
	const { drag, elementId } = loss;
	return `Ended your ${elementId === void 0 ? `"${drag}" drag` : `${carriedDragWords(drag) ?? `"${drag}" drag of`} ${elementId}`}: ${gestureReason(loss)}`;
}
// ../../packages/bpmn-modeler/src/kernel/domain/editingLock.ts
var EDITABLE = { kind: "editable" };
function lockEditing(state, reason) {
	if (state.kind === "locked") return {
		state,
		changed: false
	};
	return {
		state: {
			kind: "locked",
			reason,
			refusalReported: false
		},
		changed: true
	};
}
function unlockEditing(state) {
	return {
		state: EDITABLE,
		changed: state.kind === "locked"
	};
}
function isEditingLocked(state) {
	return state.kind === "locked";
}
function refuseEdit(state, dropsTypedText = false) {
	if (state.kind === "editable") return {
		state,
		refused: false,
		report: false
	};
	if (state.refusalReported) return {
		state,
		refused: true,
		report: dropsTypedText
	};
	return {
		state: {
			...state,
			refusalReported: true
		},
		refused: true,
		report: true
	};
}
var RUNS_WHILE_LOCKED = new Set([
	"copy",
	"stepZoom",
	"zoom",
	"moveCanvas",
	"selectElements",
	"lassoTool",
	"handTool",
	"find",
	"undo",
	"redo",
	"toggleLinting",
	"copySelectionAsImage",
	"toggleTokenSimulation",
	"togglePauseTokenSimulation",
	"resetTokenSimulation",
	"toggleTokenSimulationLog"
]);
function editorActionWhileLocked(action) {
	return RUNS_WHILE_LOCKED.has(action) ? "run" : "refuse";
}
var DRAGS_WHILE_LOCKED = new Set([
	"hand",
	"hand.move",
	"lasso",
	"lasso.selection"
]);
function dragAllowedWhileLocked(prefix) {
	return DRAGS_WHILE_LOCKED.has(prefix);
}
var PALETTE_ENTRIES_WHILE_LOCKED = new Set(["hand-tool", "lasso-tool"]);
function paletteEntryWhileLocked(action) {
	return PALETTE_ENTRIES_WHILE_LOCKED.has(action);
}
var REFUSAL_REASON = { documentUnreadable: "the document cannot be read, and the diagram is read-only until it can" };
function refusedEditWarning(reason, typedText) {
	return `Refused ${typedText === void 0 ? "an edit" : `${quoted(typedText)} typed into a label`}: ${REFUSAL_REASON[reason]}`;
}
// ../../packages/bpmn-modeler/src/kernel/domain/textRange.ts
function clampedRange(range, length) {
	const start = Math.min(range?.start ?? length, length);
	return {
		start,
		end: Math.max(start, Math.min(range?.end ?? length, length))
	};
}
// ../../packages/bpmn-modeler/src/kernel/domain/labelEditAcrossImport.ts
function labelEditAcrossImport(held, reimported) {
	if (reimported.kind === "found" && reimported.label === held.startText) return {
		kind: "reopen",
		text: held.typedText,
		caret: clampedRange(held.caret, held.typedText.length)
	};
	const committed = held.typedText.trim();
	if (committed === held.startText || reimported.kind === "found" && committed === reimported.label) return { kind: "drop" };
	return {
		kind: "drop",
		loss: {
			kind: "labelEdit",
			elementId: held.elementId,
			text: committed,
			reason: reimported.kind === "found" ? "changed" : reimported.kind
		}
	};
}
var LABEL_EDIT_REASONS = {
	gone: goneReason,
	changed: () => "the re-imported diagram changed that label",
	failed: () => FAILED
};
function labelEditWarning({ elementId, text, reason }) {
	return `Dropped ${quoted(text)} typed into the label of ${elementId}: ${LABEL_EDIT_REASONS[reason](elementId)}`;
}
// ../../packages/bpmn-modeler/src/kernel/domain/panelInputAcrossImport.ts
function dropped(held, reason) {
	return {
		kind: "drop",
		loss: {
			kind: "panelInput",
			elementId: held.elementId,
			field: held.field,
			text: held.droppedText ?? held.typedText,
			reason
		}
	};
}
function panelInputAcrossImport(held, reimported) {
	switch (reimported.kind) {
		case "failed":
		case "gone": return dropped(held, reimported.kind);
		case "fieldGone": return dropped(held, "changed");
		case "unreadable": return dropped(held, "imported");
	}
	if (held.startText === void 0) return dropped(held, "imported");
	if (reimported.text === held.startText) return held.typedText === held.startText ? { kind: "drop" } : {
		kind: "putBack",
		text: held.typedText,
		selection: clampedRange(held.selection, held.typedText.length)
	};
	return held.typedText === reimported.text ? { kind: "drop" } : dropped(held, "changed");
}
function panelFocusAcrossImport(selection, reimported) {
	return reimported.kind === "found" ? {
		kind: "focus",
		selection: clampedRange(selection, reimported.text.length)
	} : { kind: "none" };
}
function heldPanelField(focused, dropped, earlier) {
	const elementId = focused?.elementId;
	if (!focused || elementId === void 0) return {
		held: earlier,
		others: dropped
	};
	const ofField = (call) => call.origin?.elementId === elementId && call.origin.fieldId === focused.fieldId;
	const fieldCalls = dropped.filter(ofField);
	const last = fieldCalls[fieldCalls.length - 1];
	return {
		held: {
			elementId,
			field: focused.fieldId,
			selection: focused.selection,
			inPopup: focused.inPopup,
			input: last && {
				elementId,
				field: focused.fieldId,
				startText: last.origin?.startText,
				typedText: focused.text,
				droppedText: last.text,
				selection: focused.selection
			}
		},
		superseded: earlier,
		others: dropped.filter((call) => !ofField(call))
	};
}
function droppedPanelCallLoss(call, outcome) {
	return {
		kind: "panelInput",
		elementId: call.origin?.elementId,
		field: call.origin?.fieldId,
		text: call.text,
		reason: outcome
	};
}
var PANEL_INPUT_REASONS = {
	imported: () => "the diagram was re-imported before it was applied",
	failed: () => FAILED,
	gone: goneReason,
	changed: () => "the re-imported diagram changed that field"
};
function panelInputWarning({ elementId, field, text, reason }) {
	const target = field === void 0 ? "the properties panel" : `the ${field} field`;
	const of = elementId === void 0 ? "" : ` of ${elementId}`;
	const why = PANEL_INPUT_REASONS[reason](elementId ?? "the element");
	return `Dropped ${quoted(text) ?? "input"} typed into ${target}${of}: ${why}`;
}
// ../../packages/bpmn-modeler/src/kernel/domain/localInputLoss.ts
function localInputLossWarning(loss) {
	switch (loss.kind) {
		case "gesture": return gestureWarning(loss);
		case "labelEdit": return labelEditWarning(loss);
		case "panelInput": return panelInputWarning(loss);
	}
}
// ../../packages/bpmn-modeler/src/kernel/domain/stoppedCommand.ts
var COMMAND_STACK_CALLS = [
	"execute",
	"undo",
	"redo"
];
var WHAT_STOPPED = {
	execute: (command) => `the "${command}" command`,
	undo: (command) => `the undo of "${command}"`,
	redo: (command) => `the redo of "${command}"`
};
function stoppedCommandWarning({ call, command, reason }) {
	return `Stopped ${WHAT_STOPPED[call](command)} after it failed: ${reason}. What it changed before the failure stays in the diagram and is saved with the next edit`;
}
// ../../packages/bpmn-modeler/src/kernel/domain/lostEdit.ts
var LOST_INPUT_REASON = {
	imported: "outsideChange",
	gone: "outsideChange",
	changed: "outsideChange",
	unknownDrag: "outsideChange",
	failed: "importFailed"
};
function shownName(value) {
	const text = typeof value === "string" ? value.trim() : "";
	return text === "" ? void 0 : text;
}
function withKnown(report) {
	return Object.fromEntries(Object.entries(report).filter(([, value]) => value !== void 0));
}
function lostInputReport(loss, names) {
	return withKnown({
		warning: localInputLossWarning(loss),
		edit: loss.kind,
		reason: LOST_INPUT_REASON[loss.reason],
		elementId: loss.elementId,
		elementName: names.before ?? names.after,
		text: loss.kind === "gesture" ? void 0 : loss.text
	});
}
function stoppedCommandReport(stopped, element) {
	return withKnown({
		warning: stoppedCommandWarning(stopped),
		edit: "command",
		reason: "commandFailed",
		elementId: element.elementId,
		elementName: element.elementName
	});
}
function refusedEditReport(reason, element, typedText) {
	return withKnown({
		warning: refusedEditWarning(reason, typedText),
		edit: "refusedEdit",
		reason,
		elementId: element.elementId,
		elementName: element.elementName,
		text: typedText
	});
}
function lostElementOf(element, elementName) {
	if (!element) return {};
	const businessObjectId = element.businessObject?.id;
	return {
		elementId: typeof businessObjectId === "string" ? businessObjectId : element.id,
		...elementName === void 0 ? {} : { elementName }
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/elementNames.ts
function shownNameOf(element) {
	if (!element) return void 0;
	return shownName(getLabel(element)) ?? shownName(element.businessObject?.name);
}
function businessObjectIdOf(element) {
	return element.businessObject?.id;
}
var ElementNames = class {
	constructor(services) {
		_defineProperty(this, "services", void 0);
		this.services = services;
	}
	snapshot() {
		const names = new Map();
		for (const element of this.registry()?.getAll() ?? []) {
			const name = shownNameOf(element);
			if (name === void 0) continue;
			names.set(element.id, name);
			const businessObjectId = businessObjectIdOf(element);
			if (typeof businessObjectId === "string") names.set(businessObjectId, name);
		}
		return names;
	}
	nameOf(elementId) {
		const registry = this.registry();
		if (!registry) return void 0;
		return shownNameOf(registry.get(elementId) ?? registry.getAll().find((candidate) => businessObjectIdOf(candidate) === elementId));
	}
	registry() {
		return this.services.liveService("elementRegistry");
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/editingLock.ts
var KernelEditingLock = class {
	constructor(eventBus) {
		_defineProperty(this, "eventBus", void 0);
		_defineProperty(this, "state", EDITABLE);
		this.eventBus = eventBus;
	}
	isLocked() {
		return isEditingLocked(this.state);
	}
	get reason() {
		return this.state.kind === "locked" ? this.state.reason : void 0;
	}
	lock(reason) {
		return this.follow(lockEditing(this.state, reason));
	}
	unlock() {
		return this.follow(unlockEditing(this.state));
	}
	refuse(dropsTypedText = false) {
		const refusal = refuseEdit(this.state, dropsTypedText);
		this.state = refusal.state;
		if (refusal.refused) this.eventBus.fire(EDITING_LOCK_REFUSED, {});
		return refusal.report;
	}
	follow(change) {
		this.state = change.state;
		if (change.changed) {
			const event = { locked: this.isLocked() };
			this.eventBus.fire(EDITING_LOCK_CHANGED, event);
		}
		return change.changed;
	}
};
function createEditingLockModule() {
	function editingLock(eventBus) {
		return new KernelEditingLock(eventBus);
	}
	editingLock.$inject = ["eventBus"];
	return { [EDITING_LOCK_SERVICE]: ["factory", editingLock] };
}
function editingLockOf(surface) {
	const lock = surface.getService("injector").get(EDITING_LOCK_SERVICE, false);
	if (!lock) return;
	const eventBus = surface.getService("eventBus");
	return {
		lock: (reason) => {
			lock.lock(reason);
		},
		unlock: () => {
			lock.unlock();
		},
		isLocked: () => lock.isLocked(),
		onRefused: (listener) => {
			const notify = () => listener();
			eventBus.on(EDITING_LOCK_REFUSED, HOST_PRIORITY, notify);
			return () => eventBus.off(EDITING_LOCK_REFUSED, notify);
		}
	};
}
var VETO_PRIORITY = 1e4;
var END_INPUT_PRIORITY = 1e4;
var HOST_PRIORITY = 250;
var PALETTE_PRIORITY = 250;
function labelOf(element) {
	return getLabel(element);
}
var STEP_TO_TAKE = {
	undo: "canUndo",
	redo: "canRedo"
};
var EditingGuard = class {
	constructor(services, carry, reporter) {
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "carry", void 0);
		_defineProperty(this, "reporter", void 0);
		_defineProperty(this, "importing", 0);
		_defineProperty(this, "lock", void 0);
		this.services = services;
		this.carry = carry;
		this.reporter = reporter;
	}
	wire(store, roots) {
		const lock = this.services.optionalService(EDITING_LOCK_SERVICE);
		this.lock = lock;
		if (!lock) return;
		store.add(() => {
			if (this.lock === lock) this.lock = void 0;
		});
		const eventBus = this.services.service("eventBus");
		const on = (event, priority, listener) => {
			eventBus.on(event, priority, listener);
			store.add(() => eventBus.off(event, listener));
		};
		on(EDITING_LOCK_CHANGED, END_INPUT_PRIORITY, ((event) => this.followLock(event.locked)));
		on("palette.changed", PALETTE_PRIORITY, (() => this.markPalette(roots)));
		on(EDITING_LOCK_CHANGED, PALETTE_PRIORITY, (() => this.markPalette(roots)));
		on("editorActions.allowed", VETO_PRIORITY, ((event) => this.veto(editorActionWhileLocked(event.action) === "refuse")));
		on("contextPad.open.allowed", VETO_PRIORITY, (() => this.blocks() ? false : void 0));
		on("popupMenu.open.allowed", VETO_PRIORITY, (() => this.veto(true)));
		on("directEditing.activate.allowed", VETO_PRIORITY, ((event) => this.veto(true, event.element)));
		on("drag.start", VETO_PRIORITY, (() => {
			const context = this.services.optionalService("dragging")?.context();
			return this.veto(!dragAllowedWhileLocked(context?.prefix ?? ""), context?.data && heldElementOf(context.prefix, context.data));
		}));
		const commandStack = this.services.optionalService("commandStack");
		if (commandStack) this.guardCommands(commandStack);
	}
	async duringImport(load) {
		this.importing++;
		try {
			return await load();
		} finally {
			this.importing--;
		}
	}
	blocks() {
		return this.importing === 0 && (this.lock?.isLocked() ?? false);
	}
	veto(edits, element) {
		if (!edits || !this.blocks()) return;
		this.refuse(element);
		return false;
	}
	refuse(element, typed) {
		const lock = this.lock;
		if (!lock?.refuse(typed !== void 0) || !lock.reason) return;
		this.reporter.reportLostEdit(refusedEditReport(lock.reason, lostElementOf(element, shownNameOf(element)), typed?.text));
	}
	refuseCommand(command, context) {
		const element = commandContextElement(context);
		const typing = typingRefusedBy(command, context, element && labelOf(element), this.services.optionalService("directEditing")?.isActive() ?? false);
		if (typing.kind === "unchangedLabel") return;
		this.refuse(element, typing.kind === "typedLabel" ? { text: typing.text } : void 0);
	}
	guardCommands(commandStack) {
		let depth = 0;
		for (const call of COMMAND_STACK_CALLS) {
			const run = commandStack[call].bind(commandStack);
			commandStack[call] = (...args) => {
				if (depth === 0 && this.blocks()) {
					const step = STEP_TO_TAKE[call];
					if (!step || commandStack[step]()) this.refuseCommand(args[0], args[1]);
					return;
				}
				depth++;
				try {
					return run(...args);
				} finally {
					depth--;
				}
			};
		}
	}
	followLock(locked) {
		const contextPad = this.services.optionalService("contextPad");
		if (!locked) {
			const selected = this.services.optionalService("selection")?.get() ?? [];
			if (contextPad && selected.length > 0) contextPad.open(selected.length === 1 ? selected[0] : selected);
			return;
		}
		this.carry.endHeldInput();
		for (const name of ["contextPad", "popupMenu"]) {
			const closable = this.services.optionalService(name);
			if (closable?.isOpen()) closable.close();
		}
	}
	markPalette(roots) {
		const locked = this.lock?.isLocked() ?? false;
		for (const root of roots) for (const entry of root.querySelectorAll(".djs-palette .entry")) if (locked && !paletteEntryWhileLocked(entry.dataset.action ?? "")) entry.setAttribute("aria-disabled", "true");
		else entry.removeAttribute("aria-disabled");
	}
};
// ../../packages/bpmn-modeler/src/kernel/domain/diagramTextGuardName.ts
var DIAGRAM_TEXT_GUARD = "diagramTextGuard";
// ../../packages/bpmn-modeler/src/kernel/service/diagramTextReadability.ts
async function isReadableBy(surface, text) {
	if (isBlankDocument(text)) return false;
	try {
		return (await surface.getService(DIAGRAM_TEXT_GUARD).inspect(text ?? "")).kind === "accepted";
	} catch {
		return true;
	}
}
// ../../packages/bpmn-modeler/src/modeSession/service/surfaceCapabilities.ts
function isEditableSurface(handle) {
	return editsDiagram(handle);
}
function togglesMode(handle) {
	return "setMode" in handle;
}
function editsDiagram(handle) {
	return "newDiagram" in handle;
}
function holdsPendingSave(handle) {
	return "flushContentSaved" in handle;
}
// ../../packages/bpmn-modeler/src/modeSession/domain/servingSurfaces.ts
function servingSurfaces(offered, engine) {
	const onModeler = (mode) => engine !== void 0 && offered.includes("implement") ? {
		kind: "modeler",
		engine,
		mode
	} : void 0;
	const ownFactory = (factory) => offered.includes(factory) ? {
		kind: "own",
		factory
	} : void 0;
	return {
		view: ownFactory("view"),
		design: onModeler("design") ?? ownFactory("design"),
		implement: onModeler("implement")
	};
}
// ../../packages/bpmn-modeler/src/modeSession/service/modeSession.ts
async function createModeSession(options) {
	return openModeSession(options, "createModeSession");
}
async function openModeSession(options, entryName) {
	const { container, engine, surfaces } = options;
	let theme = options.theme ?? "automatic";
	let contrast = options.contrast ?? "normal";
	const serving = servingSurfaces(SURFACE_MODES.filter((mode) => surfaces[mode] !== void 0), engine);
	const available = SURFACE_MODES.filter((mode) => isModeAvailable(mode, engine) && serving[mode] !== void 0);
	if (available.length === 0) throw new Error(`${entryName}: no surface factory is available for this engine — supply at least one of view / design / implement.`);
	let busy = false;
	let disposed = false;
	const contentListeners = new Set();
	let stopForwardingEdits = () => void 0;
	function forwardEdits(surface) {
		stopForwardingEdits();
		stopForwardingEdits = editsDiagram(surface) ? surface.onCommandStackChanged(() => {
			if (!disposed) contentListeners.forEach((listener) => listener());
		}) : () => void 0;
	}
	function bindSurface(surface, mode) {
		forwardEdits(surface);
		options.onSurfaceCreated?.(surface, mode);
	}
	let currentMode = resolveInitialMode(options.initialMode ?? null, engine, available);
	let handle = await buildSurface(currentMode);
	try {
		bindSurface(handle, currentMode);
	} catch (error) {
		stopForwardingEdits();
		handle.destroy();
		throw error;
	}
	let inFlight = null;
	function safeDestroy(surface) {
		try {
			surface?.destroy();
		} catch (error) {
			if (!disposed) options.onError?.(error);
		}
	}
	async function buildSurface(mode) {
		const surface = await callFactory(mode);
		surface.setContrast(contrast);
		return surface;
	}
	function callFactory(mode) {
		const servedBy = serving[mode];
		const context = {
			container,
			engine,
			theme,
			contrast
		};
		if (servedBy.kind === "modeler") return surfaces.implement({
			...context,
			engine: servedBy.engine,
			mode: servedBy.mode
		});
		return surfaces[servedBy.factory](context);
	}
	function isAvailable(mode) {
		return available.includes(mode);
	}
	async function requestMode(target) {
		if (disposed || !isAvailable(target) || busy) return;
		const kind = planTransition(currentMode, target, engine);
		if (kind === "none") return;
		if (kind === "toggle" && togglesMode(handle)) {
			handle.setMode(target);
			currentMode = handle.getMode();
			options.onModeChanged?.(currentMode, "toggle");
			return;
		}
		await recreate(target);
	}
	async function recreate(target) {
		busy = true;
		options.onSwitchStateChanged?.(true);
		inFlight = runSwitch(target);
		try {
			await inFlight;
		} finally {
			inFlight = null;
			busy = false;
			if (!disposed) options.onSwitchStateChanged?.(false);
		}
	}
	async function runSwitch(target) {
		const original = handle;
		let snapshot;
		let xml;
		try {
			if (editsDiagram(original)) original.flushPendingInput();
			snapshot = original.captureViewState();
			xml = await original.exportDiagram();
			if (disposed) {
				safeDestroy(original);
				return;
			}
			if (holdsPendingSave(original)) await original.flushContentSaved();
			if (disposed) {
				safeDestroy(original);
				return;
			}
			await options.beforeDestroy?.();
			if (disposed) {
				safeDestroy(original);
				return;
			}
		} catch (error) {
			if (disposed) {
				safeDestroy(original);
				return;
			}
			options.onError?.(error);
			return;
		}
		stopForwardingEdits();
		original.destroy();
		let candidate = null;
		try {
			candidate = await buildSurface(target);
			if (disposed) {
				safeDestroy(candidate);
				return;
			}
			handle = candidate;
			currentMode = target;
			handle.setTheme(theme);
			handle.setContrast(contrast);
			bindSurface(handle, target);
			await handle.loadDiagram(xml);
			if (disposed) {
				safeDestroy(candidate);
				return;
			}
			handle.applyViewState(snapshot);
			options.onModeChanged?.(target, "recreate");
		} catch (error) {
			safeDestroy(candidate);
			if (disposed) return;
			options.onError?.(error);
			await buildFallback(xml);
		}
	}
	async function buildFallback(xml) {
		const fallback = defaultMode(engine, available);
		let surface = null;
		try {
			surface = await buildSurface(fallback);
			if (disposed) {
				safeDestroy(surface);
				return;
			}
			handle = surface;
			currentMode = fallback;
			handle.setTheme(theme);
			handle.setContrast(contrast);
			bindSurface(handle, fallback);
			await handle.loadDiagram(xml);
			if (disposed) {
				safeDestroy(surface);
				return;
			}
			options.onModeChanged?.(fallback, "fallback");
		} catch (error) {
			safeDestroy(surface);
			if (!disposed) options.onError?.(error);
		}
	}
	return {
		getMode: () => currentMode,
		getHandle: () => handle,
		availableModes: () => available,
		isAvailable,
		requestMode,
		flushPendingInput: () => {
			if (!disposed && editsDiagram(handle)) handle.flushPendingInput();
		},
		onContentChanged: (listener) => {
			contentListeners.add(listener);
			return () => {
				contentListeners.delete(listener);
			};
		},
		setTheme: (next) => {
			if (disposed) return;
			theme = next;
			handle.setTheme(next);
		},
		setContrast: (next) => {
			if (disposed) return;
			contrast = next;
			handle.setContrast(next);
		},
		destroy: async () => {
			if (disposed) return;
			disposed = true;
			stopForwardingEdits();
			if (inFlight) await inFlight;
			else handle.destroy();
		}
	};
}
// src/domain/tabTextHistory.ts
var TabTextHistory = class {
	constructor(editable) {
		_defineProperty(this, "editable", void 0);
		_defineProperty(this, "sawContent", false);
		_defineProperty(this, "showsNewModel", false);
		this.editable = editable;
	}
	textReceived(text) {
		if (!isBlankDocument(text)) this.sawContent = true;
	}
	edited() {
		this.sawContent = true;
	}
	newModelShown() {
		this.showsNewModel = true;
	}
	blankTextOpens() {
		if (!this.editable || this.sawContent) return "emptiedDocument";
		return this.showsNewModel ? "keepNewModel" : "newModel";
	}
};
// src/adapter/out/memoryClipboard.ts
function memoryClipboard() {
	let copied = "";
	return {
		requestClipboard: () => Promise.resolve(copied),
		writeClipboard: (text) => {
			copied = text;
		}
	};
}
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep, importerUrl) {
	return new URL(dep, importerUrl).href;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(specifier, import.meta.url);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: new Set(),
						styles: new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// src/adapter/out/bpmnCanvas.ts
function surfaceFactories(panelParent, clipboard) {
	const linting = async () => ({ linting: { module: await __vitePreload(() => import("../shared/lint-BNBVdr2l.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8]), import.meta.url) } });
	return {
		view: async ({ container, theme }) => {
			const { createViewModeler } = await __vitePreload(async () => {
				const { createViewModeler } = await import("../shared/viewFeatures-DM6OSHC9.js");
				return { createViewModeler };
			}, __vite__mapDeps([9,10,1,2,3,11,4,5,12,13,6,14]), import.meta.url);
			return createViewModeler(container, {
				theme,
				propertiesPanel: { parent: panelParent }
			});
		},
		design: async ({ container, theme }) => {
			const { createDesignModeler } = await __vitePreload(async () => {
				const { createDesignModeler } = await import("../shared/designFeatures-dfS5cHtU.js");
				return { createDesignModeler };
			}, __vite__mapDeps([15,16,1,2,3,11,4,10,5,17,7,18,12,13,6,14,19]), import.meta.url);
			return createDesignModeler(container, {
				theme,
				clipboard,
				propertiesPanel: { parent: panelParent },
				...await linting()
			});
		},
		implement: async ({ container, theme, mode, engine }) => {
			const { createImplementModeler } = await __vitePreload(async () => {
				const { createImplementModeler } = await import("../shared/implementFeatures-BvRN7xPl.js");
				return { createImplementModeler };
			}, __vite__mapDeps([20,2,1,3,16,11,4,10,5,17,7,18]), import.meta.url);
			return createImplementModeler(container, {
				engine,
				mode,
				theme,
				clipboard,
				propertiesPanel: { parent: panelParent },
				...await linting()
			});
		}
	};
}
function createBpmnCanvas(options) {
	const { view, design, implement } = surfaceFactories(options.panelParent, { bridge: memoryClipboard() });
	const surfaces = options.readOnly ? { view } : {
		design,
		implement
	};
	const editListeners = new Set();
	let theme = options.theme;
	let engine;
	let session;
	const history = new TabTextHistory(!options.readOnly);
	const canvasFocus = () => session?.getHandle().getService("canvas");
	async function startSession(nextEngine) {
		await session?.destroy();
		engine = nextEngine;
		session = await createModeSession({
			container: options.container,
			engine,
			surfaces,
			theme,
			onSurfaceCreated: (surface) => options.onSurfaceCreated?.(surface)
		});
		const liveSession = session;
		liveSession.onContentChanged(() => {
			history.edited();
			editListeners.forEach((listener) => listener());
		});
		return liveSession;
	}
	async function sessionFor(text) {
		const nextEngine = detectEngineWithNamespaceFallback(text);
		if (!session) return startSession(nextEngine);
		let engineSwitch = engineSwitchFor(engine, nextEngine);
		if (engineSwitch === "checkReadable") {
			const readable = await isReadableBy(session.getHandle(), text);
			engineSwitch = engineSwitchFor(engine, nextEngine, readable);
		}
		return engineSwitch === "switch" ? startSession(nextEngine) : session;
	}
	async function showBlank() {
		const opening = history.blankTextOpens();
		if (opening === "keepNewModel") return;
		if (opening === "emptiedDocument") {
			if (!session) await startSession(void 0);
			throw emptyDocument();
		}
		const surface = (session && engineSwitchFor(engine, void 0) === "keep" ? session : await startSession(void 0)).getHandle();
		if (isEditableSurface(surface)) {
			await surface.newDiagram();
			history.newModelShown();
		}
	}
	async function show(text) {
		history.textReceived(text);
		if (isBlankDocument(text)) {
			await showBlank();
			return;
		}
		await (await sessionFor(text)).getHandle().reloadDiagram(text);
	}
	return {
		async importText(text) {
			try {
				await show(text);
				return { kind: "imported" };
			} catch (error) {
				console.warn("Unable to open the BPMN diagram", error);
				const cause = unreadableCauseOf(error);
				return cause ? {
					kind: "unreadable",
					cause
				} : { kind: "failed" };
			}
		},
		exportText: () => session.getHandle().exportDiagram(),
		applyPendingInput: () => session?.flushPendingInput(),
		onEdit: (listener) => {
			editListeners.add(listener);
			return () => editListeners.delete(listener);
		},
		setTheme: (next) => {
			theme = next;
			session?.setTheme(next);
		},
		focusCanvas: () => canvasFocus()?.focus(),
		isCanvasFocused: () => canvasFocus()?.isFocused() ?? false
	};
}
// src/composition/bpmnEditor.ts
async function startBpmnEditor(root) {
	i18n.extend(extras);
	i18n.setLanguage(orcaLanguage());
	installZoomKeyGuard({ resetEverywhere: true });
	const session = await openOrcaSession();
	const shortcuts = {};
	const layout = mountEditorLayout(root, "bpmn", {
		focusCanvas: () => shortcuts.target?.focusCanvas(),
		isCanvasFocused: () => shortcuts.target?.isCanvasFocused() ?? false
	});
	const readOnlyCanvas = new ReadOnlyCanvas(mountReadOnlyBanner(layout.canvas, (text) => i18n.translate(text)));
	const canvas = createBpmnCanvas({
		container: layout.canvas,
		panelParent: layout.panelMount,
		readOnly: session.readOnly,
		theme: currentOrcaTheme(),
		onSurfaceCreated: (surface) => readOnlyCanvas.applyTo(editingLockOf(surface))
	});
	followOrcaTheme((theme) => {
		applyPageThemeScope("data-bpmn-theme", theme);
		canvas.setTheme(theme);
	});
	shortcuts.target = canvas;
	const sync = syncDocument(session, canvas, { onReadabilityChanged: (change) => readOnlyCanvas.follow(change) });
	return {
		...sync,
		disconnect: () => {
			readOnlyCanvas.dispose();
			sync.disconnect();
		}
	};
}
// src/bpmn.ts
startBpmnEditor(document.getElementById("app"));
export { isLabelExternal as A, ENGINE_EXECUTION_PLATFORM as B, commandContextElement as C, getLabel as D, getExternalLabelMid as E, isAny as F, executionPlatformAttributeNames as G, ENGINE_NAMESPACE as H, SURFACE_MODE_CHANGED as I, isEngine as K, SURFACE_MODE_SERVICE as L, getBusinessObject as M, getDi as N, hasExternalLabel as O, is as P, parseEditableMode as R, waypointGrabCarries as S, getExternalLabelBounds as T, MODELER_NAMESPACE_URI as U, ENGINE_LABEL as V, detectEngine as W, dragAcrossImport as _, editingLockOf as a, heldElementOf as b, lostElementOf as c, COMMAND_STACK_CALLS as d, droppedPanelCallLoss as f, labelEditAcrossImport as g, panelInputAcrossImport as h, createEditingLockModule as i, setLabel as j, isExternalLabel as k, lostInputReport as l, panelFocusAcrossImport as m, DIAGRAM_TEXT_GUARD as n, ElementNames as o, heldPanelField as p, EditingGuard as r, shownNameOf as s, __vitePreload as t, stoppedCommandReport as u, elementsHeldByDrag as v, DEFAULT_LABEL_SIZE as w, holdsExistingElements as x, followShape as y, surfaceModeSupports as z };
