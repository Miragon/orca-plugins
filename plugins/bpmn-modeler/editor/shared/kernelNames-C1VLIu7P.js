import "./editorLayout-Dvq7WrJB.js";
import { r as SURFACE_MODE_SERVICE } from "../bpmn/main.js";
import { P as some, _ as init_dist } from "./EscapeUtil-CIBlLsG4.js";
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
// ../../packages/bpmn-modeler/src/kernel/domain/kernelNames.ts
var SURFACE_ROOTS = "surfaceRoots";
var DEBOUNCE_INPUT = "debounceInput";
var DIAGRAM_TEMPLATE = "diagramTemplate";
var BOTTOM_LEFT_CORNER = "bottomLeftCorner";
var BOTTOM_RIGHT_CORNER = "bottomRightCorner";
var RESERVED_KERNEL_NAMES = [
	SURFACE_MODE_SERVICE,
	SURFACE_ROOTS,
	BOTTOM_LEFT_CORNER,
	BOTTOM_RIGHT_CORNER
];
var BOTTOM_LEFT_CORNER_TEXTS = { label: "Canvas tools" };
export { DIAGRAM_TEMPLATE as a, getBusinessObject as c, isAny as d, DEBOUNCE_INPUT as i, getDi as l, BOTTOM_LEFT_CORNER_TEXTS as n, RESERVED_KERNEL_NAMES as o, BOTTOM_RIGHT_CORNER as r, SURFACE_ROOTS as s, BOTTOM_LEFT_CORNER as t, is as u };
