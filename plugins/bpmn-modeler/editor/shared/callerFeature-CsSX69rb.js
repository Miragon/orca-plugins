import { a as __toESM, r as __exportAll, t as __commonJSMin } from "./rolldown-runtime-IU03mCrw.js";
import { A as has, At as restoresViewboxOn, C as filter, Ct as fitCanvasToContent, D as forEach, I as isNumber, J as some, L as isObject$3, Nt as EDITING_LOCK_SERVICE, Ot as isCanvasSized, Pt as unreadableText, R as isString, S as every, St as CanvasCorner, U as omit, V as map$1, Xt as _defineProperty, at as MAP, b as debounce, c as isLabel$3, ct as ROTATE_CCW, ft as X, g as SearchPadAcrossImport, ht as registerCornerTooltips, j as init_dist, jt as EDITING_LOCK_CHANGED, kt as isUsableViewbox, lt as SCROLL_TEXT, mt as cancelPendingTooltip, nt as ViewCorner, ot as PAUSE, pt as islandIcon, st as PLAY, tt as focusCanvasFromKeystroke, ut as SQUARE, v as assign, w as find } from "./editorLayout-DwEW11zY.js";
import { A as isLabelExternal, C as commandContextElement, D as getLabel, F as isAny$1, H as ENGINE_NAMESPACE, I as SURFACE_MODE_CHANGED, L as SURFACE_MODE_SERVICE, M as getBusinessObject, N as getDi, P as is$1, R as parseEditableMode, S as waypointGrabCarries, T as getExternalLabelBounds, V as ENGINE_LABEL, W as detectEngine, _ as dragAcrossImport, b as heldElementOf, c as lostElementOf, d as COMMAND_STACK_CALLS, f as droppedPanelCallLoss, g as labelEditAcrossImport, h as panelInputAcrossImport, i as createEditingLockModule, k as isExternalLabel, l as lostInputReport, m as panelFocusAcrossImport, n as DIAGRAM_TEXT_GUARD, o as ElementNames, p as heldPanelField, r as EditingGuard, s as shownNameOf, u as stoppedCommandReport, v as elementsHeldByDrag, w as DEFAULT_LABEL_SIZE, x as holdsExistingElements, y as followShape, z as surfaceModeSupports } from "../bpmn/main.js";
import { $t as ThemeController, A as delta, At as clone, Bt as attr$1, C as CommandInterceptor, Ct as createLine, Dt as attr, Et as appendTo, G as transform, Gt as event, H as Text, Ht as clear$1, It as e, Jt as remove, K as translate, Lt as Ids, M as IdGenerator, Mt as innerSVG, N as selection_default, Nt as remove$2, O as zoomscroll_default, Ot as classes$1, Pt as BaseRenderer, Q as asTRBL, Rt as all, St as componentsToPath, Tt as append, U as Diagram, V as translate_default, Vt as classes, W as rotate, Wt as delegate, Xt as Writer, Yt as Reader, Z as asBounds, Zt as Moddle, _ as hover_tooltip_default, an as MutableDisposable, b as keyboard_move_default, bt as selfAndAllChildren, et as getBoundsMid, ft as add, g as substractTRBL, gt as getBBox, h as resizeTRBL, i as R, in as DisposableStore, j as overlays_default, jt as create, kt as clear, l as k, ln as formatErrors, mt as remove$1, nt as getMid, on as subscribe, q as getVisual, qt as query, sn as NoModelerError, t as C, un as observeCanvasSize, v as outline_default$1, w as movecanvas_default, xt as selfAndChildren, y as change_support_default, zt as assign$1 } from "./preact.module-ChoaHxIL.js";
import { a as DIAGRAM_TEMPLATE, c as mergeFeatures, d as BPMN_JS_MODDLE_PACKAGES, f as DIAGRAM_RELOADS, i as DEBOUNCE_INPUT, l as moddlePrefixOf, n as BOTTOM_LEFT_CORNER_TEXTS, o as SURFACE_ROOTS, p as DIAGRAM_PATCHED, r as BOTTOM_RIGHT_CORNER, s as kernelVocabularyOf, t as BOTTOM_LEFT_CORNER, u as settleFeatures } from "./kernelNames-D0OnXzO7.js";
import { n as escapeHTML, r as domify, t as escapeCSS } from "./EscapeUtil-nv3XXMsT.js";
// ../../libs/modeler-browser/src/canvas/service/diagramLifetime.ts
var AFTER_EVERY_MODULE$1 = -1e3;
var BEFORE_THE_CANVAS$2 = 1500;
function installForDiagramLifetime(eventBus, install) {
	let dispose;
	eventBus.on("diagram.init", AFTER_EVERY_MODULE$1, () => {
		dispose = install();
	});
	eventBus.on("diagram.destroy", BEFORE_THE_CANVAS$2, () => {
		dispose?.();
		dispose = void 0;
	});
}
// ../../libs/modeler-types/src/scripting/domain/scripting.ts
var OPEN_SCRIPT_EDITORS_STORE = "openScriptEditorsStore";
// ../../packages/bpmn-modeler/src/kernel/service/diagramReloads.ts
init_dist();
var DiagramReloads = class {
	constructor() {
		_defineProperty(this, "redraws", 0);
		_defineProperty(this, "lastReload", void 0);
		_defineProperty(this, "droppedSteps", false);
	}
	get patches() {
		return this.redraws === 0;
	}
	async redrawing(reload) {
		this.redraws++;
		try {
			return await reload();
		} finally {
			this.redraws--;
		}
	}
};
function createDiagramReloadsModule() {
	return { [DIAGRAM_RELOADS]: ["type", DiagramReloads] };
}
// ../../node_modules/bpmn-moddle/dist/index.js
var dist_exports = __exportAll({ BpmnModdle: () => SimpleBpmnModdle });
function BpmnModdle(packages, options) {
	Moddle.call(this, packages, options);
}
BpmnModdle.prototype = Object.create(Moddle.prototype);
BpmnModdle.prototype.fromXML = function(xmlStr, typeName, options) {
	if (!isString(typeName)) {
		options = typeName;
		typeName = "bpmn:Definitions";
	}
	var reader = new Reader(assign({
		model: this,
		lax: true
	}, options));
	var rootHandler = reader.handler(typeName);
	return reader.fromXML(xmlStr, rootHandler);
};
BpmnModdle.prototype.toXML = function(element, options) {
	var writer = new Writer(options);
	return new Promise(function(resolve, reject) {
		try {
			var result = writer.toXML(element);
			return resolve({
				xml: result.xml,
				warnings: result.warnings
			});
		} catch (err) {
			return reject(err);
		}
	});
};
var packages = {
	bpmn: {
		name: "BPMN20",
		uri: "http://www.omg.org/spec/BPMN/20100524/MODEL",
		prefix: "bpmn",
		associations: [],
		types: [
			{
				name: "Interface",
				superClass: ["RootElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "operations",
						type: "Operation",
						isMany: true
					},
					{
						name: "implementationRef",
						isAttr: true,
						type: "String"
					}
				]
			},
			{
				name: "Operation",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "inMessageRef",
						type: "Message",
						isReference: true
					},
					{
						name: "outMessageRef",
						type: "Message",
						isReference: true
					},
					{
						name: "errorRef",
						type: "Error",
						isMany: true,
						isReference: true
					},
					{
						name: "implementationRef",
						isAttr: true,
						type: "String"
					}
				]
			},
			{
				name: "EndPoint",
				superClass: ["RootElement"]
			},
			{
				name: "Auditing",
				superClass: ["BaseElement"]
			},
			{
				name: "GlobalTask",
				superClass: ["CallableElement"],
				properties: [{
					name: "resources",
					type: "ResourceRole",
					isMany: true
				}]
			},
			{
				name: "Monitoring",
				superClass: ["BaseElement"]
			},
			{
				name: "Performer",
				superClass: ["ResourceRole"]
			},
			{
				name: "Process",
				superClass: ["FlowElementsContainer", "CallableElement"],
				properties: [
					{
						name: "processType",
						type: "ProcessType",
						isAttr: true
					},
					{
						name: "isClosed",
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "auditing",
						type: "Auditing"
					},
					{
						name: "monitoring",
						type: "Monitoring"
					},
					{
						name: "properties",
						type: "Property",
						isMany: true
					},
					{
						name: "laneSets",
						isMany: true,
						replaces: "FlowElementsContainer#laneSets",
						type: "LaneSet"
					},
					{
						name: "flowElements",
						isMany: true,
						replaces: "FlowElementsContainer#flowElements",
						type: "FlowElement"
					},
					{
						name: "artifacts",
						type: "Artifact",
						isMany: true
					},
					{
						name: "resources",
						type: "ResourceRole",
						isMany: true
					},
					{
						name: "correlationSubscriptions",
						type: "CorrelationSubscription",
						isMany: true
					},
					{
						name: "supports",
						type: "Process",
						isMany: true,
						isReference: true
					},
					{
						name: "definitionalCollaborationRef",
						type: "Collaboration",
						isAttr: true,
						isReference: true
					},
					{
						name: "isExecutable",
						isAttr: true,
						type: "Boolean"
					}
				]
			},
			{
				name: "LaneSet",
				superClass: ["BaseElement"],
				properties: [{
					name: "lanes",
					type: "Lane",
					isMany: true
				}, {
					name: "name",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "Lane",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "partitionElementRef",
						type: "BaseElement",
						isAttr: true,
						isReference: true
					},
					{
						name: "partitionElement",
						type: "BaseElement"
					},
					{
						name: "flowNodeRef",
						type: "FlowNode",
						isMany: true,
						isReference: true
					},
					{
						name: "childLaneSet",
						type: "LaneSet",
						xml: { serialize: "xsi:type" }
					}
				]
			},
			{
				name: "GlobalManualTask",
				superClass: ["GlobalTask"]
			},
			{
				name: "ManualTask",
				superClass: ["Task"]
			},
			{
				name: "UserTask",
				superClass: ["Task"],
				properties: [{
					name: "renderings",
					type: "Rendering",
					isMany: true
				}, {
					name: "implementation",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "Rendering",
				superClass: ["BaseElement"]
			},
			{
				name: "HumanPerformer",
				superClass: ["Performer"]
			},
			{
				name: "PotentialOwner",
				superClass: ["HumanPerformer"]
			},
			{
				name: "GlobalUserTask",
				superClass: ["GlobalTask"],
				properties: [{
					name: "implementation",
					isAttr: true,
					type: "String"
				}, {
					name: "renderings",
					type: "Rendering",
					isMany: true
				}]
			},
			{
				name: "Gateway",
				isAbstract: true,
				superClass: ["FlowNode"],
				properties: [{
					name: "gatewayDirection",
					type: "GatewayDirection",
					"default": "Unspecified",
					isAttr: true
				}]
			},
			{
				name: "EventBasedGateway",
				superClass: ["Gateway"],
				properties: [{
					name: "instantiate",
					"default": false,
					isAttr: true,
					type: "Boolean"
				}, {
					name: "eventGatewayType",
					type: "EventBasedGatewayType",
					isAttr: true,
					"default": "Exclusive"
				}]
			},
			{
				name: "ComplexGateway",
				superClass: ["Gateway"],
				properties: [{
					name: "activationCondition",
					type: "Expression",
					xml: { serialize: "xsi:type" }
				}, {
					name: "default",
					type: "SequenceFlow",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "ExclusiveGateway",
				superClass: ["Gateway"],
				properties: [{
					name: "default",
					type: "SequenceFlow",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "InclusiveGateway",
				superClass: ["Gateway"],
				properties: [{
					name: "default",
					type: "SequenceFlow",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "ParallelGateway",
				superClass: ["Gateway"]
			},
			{
				name: "RootElement",
				isAbstract: true,
				superClass: ["BaseElement"]
			},
			{
				name: "Relationship",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "type",
						isAttr: true,
						type: "String"
					},
					{
						name: "direction",
						type: "RelationshipDirection",
						isAttr: true
					},
					{
						name: "source",
						isMany: true,
						isReference: true,
						type: "Element"
					},
					{
						name: "target",
						isMany: true,
						isReference: true,
						type: "Element"
					}
				]
			},
			{
				name: "BaseElement",
				isAbstract: true,
				properties: [
					{
						name: "id",
						isAttr: true,
						type: "String",
						isId: true
					},
					{
						name: "documentation",
						type: "Documentation",
						isMany: true
					},
					{
						name: "extensionDefinitions",
						type: "ExtensionDefinition",
						isMany: true,
						isReference: true
					},
					{
						name: "extensionElements",
						type: "ExtensionElements"
					}
				]
			},
			{
				name: "Extension",
				properties: [{
					name: "mustUnderstand",
					"default": false,
					isAttr: true,
					type: "Boolean"
				}, {
					name: "definition",
					type: "ExtensionDefinition",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "ExtensionDefinition",
				properties: [{
					name: "name",
					isAttr: true,
					type: "String"
				}, {
					name: "extensionAttributeDefinitions",
					type: "ExtensionAttributeDefinition",
					isMany: true
				}]
			},
			{
				name: "ExtensionAttributeDefinition",
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "type",
						isAttr: true,
						type: "String"
					},
					{
						name: "isReference",
						"default": false,
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "extensionDefinition",
						type: "ExtensionDefinition",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "ExtensionElements",
				properties: [
					{
						name: "valueRef",
						isAttr: true,
						isReference: true,
						type: "Element"
					},
					{
						name: "values",
						type: "Element",
						isMany: true
					},
					{
						name: "extensionAttributeDefinition",
						type: "ExtensionAttributeDefinition",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "Documentation",
				superClass: ["BaseElement"],
				properties: [{
					name: "text",
					type: "String",
					isBody: true
				}, {
					name: "textFormat",
					"default": "text/plain",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "Event",
				isAbstract: true,
				superClass: ["FlowNode", "InteractionNode"],
				properties: [{
					name: "properties",
					type: "Property",
					isMany: true
				}]
			},
			{
				name: "IntermediateCatchEvent",
				superClass: ["CatchEvent"]
			},
			{
				name: "IntermediateThrowEvent",
				superClass: ["ThrowEvent"]
			},
			{
				name: "EndEvent",
				superClass: ["ThrowEvent"]
			},
			{
				name: "StartEvent",
				superClass: ["CatchEvent"],
				properties: [{
					name: "isInterrupting",
					"default": true,
					isAttr: true,
					type: "Boolean"
				}]
			},
			{
				name: "ThrowEvent",
				isAbstract: true,
				superClass: ["Event"],
				properties: [
					{
						name: "dataInputs",
						type: "DataInput",
						isMany: true
					},
					{
						name: "dataInputAssociations",
						type: "DataInputAssociation",
						isMany: true
					},
					{
						name: "inputSet",
						type: "InputSet"
					},
					{
						name: "eventDefinitions",
						type: "EventDefinition",
						isMany: true
					},
					{
						name: "eventDefinitionRef",
						type: "EventDefinition",
						isMany: true,
						isReference: true
					}
				]
			},
			{
				name: "CatchEvent",
				isAbstract: true,
				superClass: ["Event"],
				properties: [
					{
						name: "parallelMultiple",
						isAttr: true,
						type: "Boolean",
						"default": false
					},
					{
						name: "dataOutputs",
						type: "DataOutput",
						isMany: true
					},
					{
						name: "dataOutputAssociations",
						type: "DataOutputAssociation",
						isMany: true
					},
					{
						name: "outputSet",
						type: "OutputSet"
					},
					{
						name: "eventDefinitions",
						type: "EventDefinition",
						isMany: true
					},
					{
						name: "eventDefinitionRef",
						type: "EventDefinition",
						isMany: true,
						isReference: true
					}
				]
			},
			{
				name: "BoundaryEvent",
				superClass: ["CatchEvent"],
				properties: [{
					name: "cancelActivity",
					"default": true,
					isAttr: true,
					type: "Boolean"
				}, {
					name: "attachedToRef",
					type: "Activity",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "EventDefinition",
				isAbstract: true,
				superClass: ["RootElement"]
			},
			{
				name: "CancelEventDefinition",
				superClass: ["EventDefinition"]
			},
			{
				name: "ErrorEventDefinition",
				superClass: ["EventDefinition"],
				properties: [{
					name: "errorRef",
					type: "Error",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "TerminateEventDefinition",
				superClass: ["EventDefinition"]
			},
			{
				name: "EscalationEventDefinition",
				superClass: ["EventDefinition"],
				properties: [{
					name: "escalationRef",
					type: "Escalation",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "Escalation",
				properties: [
					{
						name: "structureRef",
						type: "ItemDefinition",
						isAttr: true,
						isReference: true
					},
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "escalationCode",
						isAttr: true,
						type: "String"
					}
				],
				superClass: ["RootElement"]
			},
			{
				name: "CompensateEventDefinition",
				superClass: ["EventDefinition"],
				properties: [{
					name: "waitForCompletion",
					isAttr: true,
					type: "Boolean",
					"default": true
				}, {
					name: "activityRef",
					type: "Activity",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "TimerEventDefinition",
				superClass: ["EventDefinition"],
				properties: [
					{
						name: "timeDate",
						type: "Expression",
						xml: { serialize: "xsi:type" }
					},
					{
						name: "timeCycle",
						type: "Expression",
						xml: { serialize: "xsi:type" }
					},
					{
						name: "timeDuration",
						type: "Expression",
						xml: { serialize: "xsi:type" }
					}
				]
			},
			{
				name: "LinkEventDefinition",
				superClass: ["EventDefinition"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "target",
						type: "LinkEventDefinition",
						isReference: true
					},
					{
						name: "source",
						type: "LinkEventDefinition",
						isMany: true,
						isReference: true
					}
				]
			},
			{
				name: "MessageEventDefinition",
				superClass: ["EventDefinition"],
				properties: [{
					name: "messageRef",
					type: "Message",
					isAttr: true,
					isReference: true
				}, {
					name: "operationRef",
					type: "Operation",
					isReference: true
				}]
			},
			{
				name: "ConditionalEventDefinition",
				superClass: ["EventDefinition"],
				properties: [{
					name: "condition",
					type: "Expression",
					xml: { serialize: "xsi:type" }
				}]
			},
			{
				name: "SignalEventDefinition",
				superClass: ["EventDefinition"],
				properties: [{
					name: "signalRef",
					type: "Signal",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "Signal",
				superClass: ["RootElement"],
				properties: [{
					name: "structureRef",
					type: "ItemDefinition",
					isAttr: true,
					isReference: true
				}, {
					name: "name",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "ImplicitThrowEvent",
				superClass: ["ThrowEvent"]
			},
			{
				name: "DataState",
				superClass: ["BaseElement"],
				properties: [{
					name: "name",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "ItemAwareElement",
				superClass: ["BaseElement"],
				properties: [{
					name: "itemSubjectRef",
					type: "ItemDefinition",
					isAttr: true,
					isReference: true
				}, {
					name: "dataState",
					type: "DataState"
				}]
			},
			{
				name: "DataAssociation",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "sourceRef",
						type: "ItemAwareElement",
						isMany: true,
						isReference: true
					},
					{
						name: "targetRef",
						type: "ItemAwareElement",
						isReference: true
					},
					{
						name: "transformation",
						type: "FormalExpression",
						xml: { serialize: "property" }
					},
					{
						name: "assignment",
						type: "Assignment",
						isMany: true
					}
				]
			},
			{
				name: "DataInput",
				superClass: ["ItemAwareElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "isCollection",
						"default": false,
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "inputSetRef",
						type: "InputSet",
						isMany: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "inputSetWithOptional",
						type: "InputSet",
						isMany: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "inputSetWithWhileExecuting",
						type: "InputSet",
						isMany: true,
						isVirtual: true,
						isReference: true
					}
				]
			},
			{
				name: "DataOutput",
				superClass: ["ItemAwareElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "isCollection",
						"default": false,
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "outputSetRef",
						type: "OutputSet",
						isMany: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "outputSetWithOptional",
						type: "OutputSet",
						isMany: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "outputSetWithWhileExecuting",
						type: "OutputSet",
						isMany: true,
						isVirtual: true,
						isReference: true
					}
				]
			},
			{
				name: "InputSet",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "dataInputRefs",
						type: "DataInput",
						isMany: true,
						isReference: true
					},
					{
						name: "optionalInputRefs",
						type: "DataInput",
						isMany: true,
						isReference: true
					},
					{
						name: "whileExecutingInputRefs",
						type: "DataInput",
						isMany: true,
						isReference: true
					},
					{
						name: "outputSetRefs",
						type: "OutputSet",
						isMany: true,
						isReference: true
					}
				]
			},
			{
				name: "OutputSet",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "dataOutputRefs",
						type: "DataOutput",
						isMany: true,
						isReference: true
					},
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "inputSetRefs",
						type: "InputSet",
						isMany: true,
						isReference: true
					},
					{
						name: "optionalOutputRefs",
						type: "DataOutput",
						isMany: true,
						isReference: true
					},
					{
						name: "whileExecutingOutputRefs",
						type: "DataOutput",
						isMany: true,
						isReference: true
					}
				]
			},
			{
				name: "Property",
				superClass: ["ItemAwareElement"],
				properties: [{
					name: "name",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "DataInputAssociation",
				superClass: ["DataAssociation"]
			},
			{
				name: "DataOutputAssociation",
				superClass: ["DataAssociation"]
			},
			{
				name: "InputOutputSpecification",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "dataInputs",
						type: "DataInput",
						isMany: true
					},
					{
						name: "dataOutputs",
						type: "DataOutput",
						isMany: true
					},
					{
						name: "inputSets",
						type: "InputSet",
						isMany: true
					},
					{
						name: "outputSets",
						type: "OutputSet",
						isMany: true
					}
				]
			},
			{
				name: "DataObject",
				superClass: ["FlowElement", "ItemAwareElement"],
				properties: [{
					name: "isCollection",
					"default": false,
					isAttr: true,
					type: "Boolean"
				}]
			},
			{
				name: "InputOutputBinding",
				properties: [
					{
						name: "inputDataRef",
						type: "InputSet",
						isAttr: true,
						isReference: true
					},
					{
						name: "outputDataRef",
						type: "OutputSet",
						isAttr: true,
						isReference: true
					},
					{
						name: "operationRef",
						type: "Operation",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "Assignment",
				superClass: ["BaseElement"],
				properties: [{
					name: "from",
					type: "Expression",
					xml: { serialize: "xsi:type" }
				}, {
					name: "to",
					type: "Expression",
					xml: { serialize: "xsi:type" }
				}]
			},
			{
				name: "DataStore",
				superClass: ["RootElement", "ItemAwareElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "capacity",
						isAttr: true,
						type: "Integer"
					},
					{
						name: "isUnlimited",
						"default": true,
						isAttr: true,
						type: "Boolean"
					}
				]
			},
			{
				name: "DataStoreReference",
				superClass: ["ItemAwareElement", "FlowElement"],
				properties: [{
					name: "dataStoreRef",
					type: "DataStore",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "DataObjectReference",
				superClass: ["ItemAwareElement", "FlowElement"],
				properties: [{
					name: "dataObjectRef",
					type: "DataObject",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "ConversationLink",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "sourceRef",
						type: "InteractionNode",
						isAttr: true,
						isReference: true
					},
					{
						name: "targetRef",
						type: "InteractionNode",
						isAttr: true,
						isReference: true
					},
					{
						name: "name",
						isAttr: true,
						type: "String"
					}
				]
			},
			{
				name: "ConversationAssociation",
				superClass: ["BaseElement"],
				properties: [{
					name: "innerConversationNodeRef",
					type: "ConversationNode",
					isAttr: true,
					isReference: true
				}, {
					name: "outerConversationNodeRef",
					type: "ConversationNode",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "CallConversation",
				superClass: ["ConversationNode"],
				properties: [{
					name: "calledCollaborationRef",
					type: "Collaboration",
					isAttr: true,
					isReference: true
				}, {
					name: "participantAssociations",
					type: "ParticipantAssociation",
					isMany: true
				}]
			},
			{
				name: "Conversation",
				superClass: ["ConversationNode"]
			},
			{
				name: "SubConversation",
				superClass: ["ConversationNode"],
				properties: [{
					name: "conversationNodes",
					type: "ConversationNode",
					isMany: true
				}]
			},
			{
				name: "ConversationNode",
				isAbstract: true,
				superClass: ["InteractionNode", "BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "participantRef",
						type: "Participant",
						isMany: true,
						isReference: true
					},
					{
						name: "messageFlowRefs",
						type: "MessageFlow",
						isMany: true,
						isReference: true
					},
					{
						name: "correlationKeys",
						type: "CorrelationKey",
						isMany: true
					}
				]
			},
			{
				name: "GlobalConversation",
				superClass: ["Collaboration"]
			},
			{
				name: "PartnerEntity",
				superClass: ["RootElement"],
				properties: [{
					name: "name",
					isAttr: true,
					type: "String"
				}, {
					name: "participantRef",
					type: "Participant",
					isMany: true,
					isReference: true
				}]
			},
			{
				name: "PartnerRole",
				superClass: ["RootElement"],
				properties: [{
					name: "name",
					isAttr: true,
					type: "String"
				}, {
					name: "participantRef",
					type: "Participant",
					isMany: true,
					isReference: true
				}]
			},
			{
				name: "CorrelationProperty",
				superClass: ["RootElement"],
				properties: [
					{
						name: "correlationPropertyRetrievalExpression",
						type: "CorrelationPropertyRetrievalExpression",
						isMany: true
					},
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "type",
						type: "ItemDefinition",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "Error",
				superClass: ["RootElement"],
				properties: [
					{
						name: "structureRef",
						type: "ItemDefinition",
						isAttr: true,
						isReference: true
					},
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "errorCode",
						isAttr: true,
						type: "String"
					}
				]
			},
			{
				name: "CorrelationKey",
				superClass: ["BaseElement"],
				properties: [{
					name: "correlationPropertyRef",
					type: "CorrelationProperty",
					isMany: true,
					isReference: true
				}, {
					name: "name",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "Expression",
				superClass: ["BaseElement"],
				isAbstract: false,
				properties: [{
					name: "body",
					isBody: true,
					type: "String"
				}]
			},
			{
				name: "FormalExpression",
				superClass: ["Expression"],
				properties: [{
					name: "language",
					isAttr: true,
					type: "String"
				}, {
					name: "evaluatesToTypeRef",
					type: "ItemDefinition",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "Message",
				superClass: ["RootElement"],
				properties: [{
					name: "name",
					isAttr: true,
					type: "String"
				}, {
					name: "itemRef",
					type: "ItemDefinition",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "ItemDefinition",
				superClass: ["RootElement"],
				properties: [
					{
						name: "itemKind",
						type: "ItemKind",
						isAttr: true
					},
					{
						name: "structureRef",
						isAttr: true,
						type: "String"
					},
					{
						name: "isCollection",
						"default": false,
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "import",
						type: "Import",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "FlowElement",
				isAbstract: true,
				superClass: ["BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "auditing",
						type: "Auditing"
					},
					{
						name: "monitoring",
						type: "Monitoring"
					},
					{
						name: "categoryValueRef",
						type: "CategoryValue",
						isMany: true,
						isReference: true
					}
				]
			},
			{
				name: "SequenceFlow",
				superClass: ["FlowElement"],
				properties: [
					{
						name: "isImmediate",
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "conditionExpression",
						type: "Expression",
						xml: { serialize: "xsi:type" }
					},
					{
						name: "sourceRef",
						type: "FlowNode",
						isAttr: true,
						isReference: true
					},
					{
						name: "targetRef",
						type: "FlowNode",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "FlowElementsContainer",
				isAbstract: true,
				superClass: ["BaseElement"],
				properties: [{
					name: "laneSets",
					type: "LaneSet",
					isMany: true
				}, {
					name: "flowElements",
					type: "FlowElement",
					isMany: true
				}]
			},
			{
				name: "CallableElement",
				isAbstract: true,
				superClass: ["RootElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "ioSpecification",
						type: "InputOutputSpecification",
						xml: { serialize: "property" }
					},
					{
						name: "supportedInterfaceRef",
						type: "Interface",
						isMany: true,
						isReference: true
					},
					{
						name: "ioBinding",
						type: "InputOutputBinding",
						isMany: true,
						xml: { serialize: "property" }
					}
				]
			},
			{
				name: "FlowNode",
				isAbstract: true,
				superClass: ["FlowElement"],
				properties: [
					{
						name: "incoming",
						type: "SequenceFlow",
						isMany: true,
						isReference: true
					},
					{
						name: "outgoing",
						type: "SequenceFlow",
						isMany: true,
						isReference: true
					},
					{
						name: "lanes",
						type: "Lane",
						isMany: true,
						isVirtual: true,
						isReference: true
					}
				]
			},
			{
				name: "CorrelationPropertyRetrievalExpression",
				superClass: ["BaseElement"],
				properties: [{
					name: "messagePath",
					type: "FormalExpression"
				}, {
					name: "messageRef",
					type: "Message",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "CorrelationPropertyBinding",
				superClass: ["BaseElement"],
				properties: [{
					name: "dataPath",
					type: "FormalExpression"
				}, {
					name: "correlationPropertyRef",
					type: "CorrelationProperty",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "Resource",
				superClass: ["RootElement"],
				properties: [{
					name: "name",
					isAttr: true,
					type: "String"
				}, {
					name: "resourceParameters",
					type: "ResourceParameter",
					isMany: true
				}]
			},
			{
				name: "ResourceParameter",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "isRequired",
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "type",
						type: "ItemDefinition",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "CorrelationSubscription",
				superClass: ["BaseElement"],
				properties: [{
					name: "correlationKeyRef",
					type: "CorrelationKey",
					isAttr: true,
					isReference: true
				}, {
					name: "correlationPropertyBinding",
					type: "CorrelationPropertyBinding",
					isMany: true
				}]
			},
			{
				name: "MessageFlow",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "sourceRef",
						type: "InteractionNode",
						isAttr: true,
						isReference: true
					},
					{
						name: "targetRef",
						type: "InteractionNode",
						isAttr: true,
						isReference: true
					},
					{
						name: "messageRef",
						type: "Message",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "MessageFlowAssociation",
				superClass: ["BaseElement"],
				properties: [{
					name: "innerMessageFlowRef",
					type: "MessageFlow",
					isAttr: true,
					isReference: true
				}, {
					name: "outerMessageFlowRef",
					type: "MessageFlow",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "InteractionNode",
				isAbstract: true,
				properties: [{
					name: "incomingConversationLinks",
					type: "ConversationLink",
					isMany: true,
					isVirtual: true,
					isReference: true
				}, {
					name: "outgoingConversationLinks",
					type: "ConversationLink",
					isMany: true,
					isVirtual: true,
					isReference: true
				}]
			},
			{
				name: "Participant",
				superClass: ["InteractionNode", "BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "interfaceRef",
						type: "Interface",
						isMany: true,
						isReference: true
					},
					{
						name: "participantMultiplicity",
						type: "ParticipantMultiplicity"
					},
					{
						name: "endPointRefs",
						type: "EndPoint",
						isMany: true,
						isReference: true
					},
					{
						name: "processRef",
						type: "Process",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "ParticipantAssociation",
				superClass: ["BaseElement"],
				properties: [{
					name: "innerParticipantRef",
					type: "Participant",
					isAttr: true,
					isReference: true
				}, {
					name: "outerParticipantRef",
					type: "Participant",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "ParticipantMultiplicity",
				properties: [{
					name: "minimum",
					"default": 0,
					isAttr: true,
					type: "Integer"
				}, {
					name: "maximum",
					"default": 1,
					isAttr: true,
					type: "Integer"
				}],
				superClass: ["BaseElement"]
			},
			{
				name: "Collaboration",
				superClass: ["RootElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "isClosed",
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "participants",
						type: "Participant",
						isMany: true
					},
					{
						name: "messageFlows",
						type: "MessageFlow",
						isMany: true
					},
					{
						name: "artifacts",
						type: "Artifact",
						isMany: true
					},
					{
						name: "conversations",
						type: "ConversationNode",
						isMany: true
					},
					{
						name: "conversationAssociations",
						type: "ConversationAssociation"
					},
					{
						name: "participantAssociations",
						type: "ParticipantAssociation",
						isMany: true
					},
					{
						name: "messageFlowAssociations",
						type: "MessageFlowAssociation",
						isMany: true
					},
					{
						name: "correlationKeys",
						type: "CorrelationKey",
						isMany: true
					},
					{
						name: "choreographyRef",
						type: "Choreography",
						isMany: true,
						isReference: true
					},
					{
						name: "conversationLinks",
						type: "ConversationLink",
						isMany: true
					}
				]
			},
			{
				name: "ChoreographyActivity",
				isAbstract: true,
				superClass: ["FlowNode"],
				properties: [
					{
						name: "participantRef",
						type: "Participant",
						isMany: true,
						isReference: true
					},
					{
						name: "initiatingParticipantRef",
						type: "Participant",
						isAttr: true,
						isReference: true
					},
					{
						name: "correlationKeys",
						type: "CorrelationKey",
						isMany: true
					},
					{
						name: "loopType",
						type: "ChoreographyLoopType",
						"default": "None",
						isAttr: true
					}
				]
			},
			{
				name: "CallChoreography",
				superClass: ["ChoreographyActivity"],
				properties: [{
					name: "calledChoreographyRef",
					type: "Choreography",
					isAttr: true,
					isReference: true
				}, {
					name: "participantAssociations",
					type: "ParticipantAssociation",
					isMany: true
				}]
			},
			{
				name: "SubChoreography",
				superClass: ["ChoreographyActivity", "FlowElementsContainer"],
				properties: [{
					name: "artifacts",
					type: "Artifact",
					isMany: true
				}]
			},
			{
				name: "ChoreographyTask",
				superClass: ["ChoreographyActivity"],
				properties: [{
					name: "messageFlowRef",
					type: "MessageFlow",
					isMany: true,
					isReference: true
				}]
			},
			{
				name: "Choreography",
				superClass: ["Collaboration", "FlowElementsContainer"]
			},
			{
				name: "GlobalChoreographyTask",
				superClass: ["Choreography"],
				properties: [{
					name: "initiatingParticipantRef",
					type: "Participant",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "TextAnnotation",
				superClass: ["Artifact"],
				properties: [{
					name: "text",
					type: "String"
				}, {
					name: "textFormat",
					"default": "text/plain",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "Group",
				superClass: ["Artifact"],
				properties: [{
					name: "categoryValueRef",
					type: "CategoryValue",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "Association",
				superClass: ["Artifact"],
				properties: [
					{
						name: "associationDirection",
						type: "AssociationDirection",
						isAttr: true
					},
					{
						name: "sourceRef",
						type: "BaseElement",
						isAttr: true,
						isReference: true
					},
					{
						name: "targetRef",
						type: "BaseElement",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "Category",
				superClass: ["RootElement"],
				properties: [{
					name: "categoryValue",
					type: "CategoryValue",
					isMany: true
				}, {
					name: "name",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "Artifact",
				isAbstract: true,
				superClass: ["BaseElement"]
			},
			{
				name: "CategoryValue",
				superClass: ["BaseElement"],
				properties: [{
					name: "categorizedFlowElements",
					type: "FlowElement",
					isMany: true,
					isVirtual: true,
					isReference: true
				}, {
					name: "value",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "Activity",
				isAbstract: true,
				superClass: ["FlowNode"],
				properties: [
					{
						name: "isForCompensation",
						"default": false,
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "default",
						type: "SequenceFlow",
						isAttr: true,
						isReference: true
					},
					{
						name: "ioSpecification",
						type: "InputOutputSpecification",
						xml: { serialize: "property" }
					},
					{
						name: "boundaryEventRefs",
						type: "BoundaryEvent",
						isMany: true,
						isReference: true
					},
					{
						name: "properties",
						type: "Property",
						isMany: true
					},
					{
						name: "dataInputAssociations",
						type: "DataInputAssociation",
						isMany: true
					},
					{
						name: "dataOutputAssociations",
						type: "DataOutputAssociation",
						isMany: true
					},
					{
						name: "startQuantity",
						"default": 1,
						isAttr: true,
						type: "Integer"
					},
					{
						name: "resources",
						type: "ResourceRole",
						isMany: true
					},
					{
						name: "completionQuantity",
						"default": 1,
						isAttr: true,
						type: "Integer"
					},
					{
						name: "loopCharacteristics",
						type: "LoopCharacteristics"
					}
				]
			},
			{
				name: "ServiceTask",
				superClass: ["Task"],
				properties: [{
					name: "implementation",
					isAttr: true,
					type: "String"
				}, {
					name: "operationRef",
					type: "Operation",
					isAttr: true,
					isReference: true
				}]
			},
			{
				name: "SubProcess",
				superClass: [
					"Activity",
					"FlowElementsContainer",
					"InteractionNode"
				],
				properties: [{
					name: "triggeredByEvent",
					"default": false,
					isAttr: true,
					type: "Boolean"
				}, {
					name: "artifacts",
					type: "Artifact",
					isMany: true
				}]
			},
			{
				name: "LoopCharacteristics",
				isAbstract: true,
				superClass: ["BaseElement"]
			},
			{
				name: "MultiInstanceLoopCharacteristics",
				superClass: ["LoopCharacteristics"],
				properties: [
					{
						name: "isSequential",
						"default": false,
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "behavior",
						type: "MultiInstanceBehavior",
						"default": "All",
						isAttr: true
					},
					{
						name: "loopCardinality",
						type: "Expression",
						xml: { serialize: "xsi:type" }
					},
					{
						name: "loopDataInputRef",
						type: "ItemAwareElement",
						isReference: true
					},
					{
						name: "loopDataOutputRef",
						type: "ItemAwareElement",
						isReference: true
					},
					{
						name: "inputDataItem",
						type: "DataInput",
						xml: { serialize: "property" }
					},
					{
						name: "outputDataItem",
						type: "DataOutput",
						xml: { serialize: "property" }
					},
					{
						name: "complexBehaviorDefinition",
						type: "ComplexBehaviorDefinition",
						isMany: true
					},
					{
						name: "completionCondition",
						type: "Expression",
						xml: { serialize: "xsi:type" }
					},
					{
						name: "oneBehaviorEventRef",
						type: "EventDefinition",
						isAttr: true,
						isReference: true
					},
					{
						name: "noneBehaviorEventRef",
						type: "EventDefinition",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "StandardLoopCharacteristics",
				superClass: ["LoopCharacteristics"],
				properties: [
					{
						name: "testBefore",
						"default": false,
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "loopCondition",
						type: "Expression",
						xml: { serialize: "xsi:type" }
					},
					{
						name: "loopMaximum",
						type: "Integer",
						isAttr: true
					}
				]
			},
			{
				name: "CallActivity",
				superClass: ["Activity", "InteractionNode"],
				properties: [{
					name: "calledElement",
					type: "String",
					isAttr: true
				}]
			},
			{
				name: "Task",
				superClass: ["Activity", "InteractionNode"]
			},
			{
				name: "SendTask",
				superClass: ["Task"],
				properties: [
					{
						name: "implementation",
						isAttr: true,
						type: "String"
					},
					{
						name: "operationRef",
						type: "Operation",
						isAttr: true,
						isReference: true
					},
					{
						name: "messageRef",
						type: "Message",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "ReceiveTask",
				superClass: ["Task"],
				properties: [
					{
						name: "implementation",
						isAttr: true,
						type: "String"
					},
					{
						name: "instantiate",
						"default": false,
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "operationRef",
						type: "Operation",
						isAttr: true,
						isReference: true
					},
					{
						name: "messageRef",
						type: "Message",
						isAttr: true,
						isReference: true
					}
				]
			},
			{
				name: "ScriptTask",
				superClass: ["Task"],
				properties: [{
					name: "scriptFormat",
					isAttr: true,
					type: "String"
				}, {
					name: "script",
					type: "String"
				}]
			},
			{
				name: "BusinessRuleTask",
				superClass: ["Task"],
				properties: [{
					name: "implementation",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "AdHocSubProcess",
				superClass: ["SubProcess"],
				properties: [
					{
						name: "completionCondition",
						type: "Expression",
						xml: { serialize: "xsi:type" }
					},
					{
						name: "ordering",
						type: "AdHocOrdering",
						isAttr: true
					},
					{
						name: "cancelRemainingInstances",
						"default": true,
						isAttr: true,
						type: "Boolean"
					}
				]
			},
			{
				name: "Transaction",
				superClass: ["SubProcess"],
				properties: [{
					name: "protocol",
					isAttr: true,
					type: "String"
				}, {
					name: "method",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "GlobalScriptTask",
				superClass: ["GlobalTask"],
				properties: [{
					name: "scriptLanguage",
					isAttr: true,
					type: "String"
				}, {
					name: "script",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "GlobalBusinessRuleTask",
				superClass: ["GlobalTask"],
				properties: [{
					name: "implementation",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "ComplexBehaviorDefinition",
				superClass: ["BaseElement"],
				properties: [{
					name: "condition",
					type: "FormalExpression"
				}, {
					name: "event",
					type: "ImplicitThrowEvent"
				}]
			},
			{
				name: "ResourceRole",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "resourceRef",
						type: "Resource",
						isReference: true
					},
					{
						name: "resourceParameterBindings",
						type: "ResourceParameterBinding",
						isMany: true
					},
					{
						name: "resourceAssignmentExpression",
						type: "ResourceAssignmentExpression"
					},
					{
						name: "name",
						isAttr: true,
						type: "String"
					}
				]
			},
			{
				name: "ResourceParameterBinding",
				properties: [{
					name: "expression",
					type: "Expression",
					xml: { serialize: "xsi:type" }
				}, {
					name: "parameterRef",
					type: "ResourceParameter",
					isAttr: true,
					isReference: true
				}],
				superClass: ["BaseElement"]
			},
			{
				name: "ResourceAssignmentExpression",
				properties: [{
					name: "expression",
					type: "Expression",
					xml: { serialize: "xsi:type" }
				}],
				superClass: ["BaseElement"]
			},
			{
				name: "Import",
				properties: [
					{
						name: "importType",
						isAttr: true,
						type: "String"
					},
					{
						name: "location",
						isAttr: true,
						type: "String"
					},
					{
						name: "namespace",
						isAttr: true,
						type: "String"
					}
				]
			},
			{
				name: "Definitions",
				superClass: ["BaseElement"],
				properties: [
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "targetNamespace",
						isAttr: true,
						type: "String"
					},
					{
						name: "expressionLanguage",
						"default": "http://www.w3.org/1999/XPath",
						isAttr: true,
						type: "String"
					},
					{
						name: "typeLanguage",
						"default": "http://www.w3.org/2001/XMLSchema",
						isAttr: true,
						type: "String"
					},
					{
						name: "imports",
						type: "Import",
						isMany: true
					},
					{
						name: "extensions",
						type: "Extension",
						isMany: true
					},
					{
						name: "rootElements",
						type: "RootElement",
						isMany: true
					},
					{
						name: "diagrams",
						isMany: true,
						type: "bpmndi:BPMNDiagram"
					},
					{
						name: "exporter",
						isAttr: true,
						type: "String"
					},
					{
						name: "relationships",
						type: "Relationship",
						isMany: true
					},
					{
						name: "exporterVersion",
						isAttr: true,
						type: "String"
					}
				]
			}
		],
		enumerations: [
			{
				name: "ProcessType",
				literalValues: [
					{ name: "None" },
					{ name: "Public" },
					{ name: "Private" }
				]
			},
			{
				name: "GatewayDirection",
				literalValues: [
					{ name: "Unspecified" },
					{ name: "Converging" },
					{ name: "Diverging" },
					{ name: "Mixed" }
				]
			},
			{
				name: "EventBasedGatewayType",
				literalValues: [{ name: "Parallel" }, { name: "Exclusive" }]
			},
			{
				name: "RelationshipDirection",
				literalValues: [
					{ name: "None" },
					{ name: "Forward" },
					{ name: "Backward" },
					{ name: "Both" }
				]
			},
			{
				name: "ItemKind",
				literalValues: [{ name: "Physical" }, { name: "Information" }]
			},
			{
				name: "ChoreographyLoopType",
				literalValues: [
					{ name: "None" },
					{ name: "Standard" },
					{ name: "MultiInstanceSequential" },
					{ name: "MultiInstanceParallel" }
				]
			},
			{
				name: "AssociationDirection",
				literalValues: [
					{ name: "None" },
					{ name: "One" },
					{ name: "Both" }
				]
			},
			{
				name: "MultiInstanceBehavior",
				literalValues: [
					{ name: "None" },
					{ name: "One" },
					{ name: "All" },
					{ name: "Complex" }
				]
			},
			{
				name: "AdHocOrdering",
				literalValues: [{ name: "Parallel" }, { name: "Sequential" }]
			}
		],
		xml: {
			tagAlias: "lowerCase",
			typePrefix: "t"
		}
	},
	bpmndi: {
		name: "BPMNDI",
		uri: "http://www.omg.org/spec/BPMN/20100524/DI",
		prefix: "bpmndi",
		types: [
			{
				name: "BPMNDiagram",
				properties: [{
					name: "plane",
					type: "BPMNPlane",
					redefines: "di:Diagram#rootElement"
				}, {
					name: "labelStyle",
					type: "BPMNLabelStyle",
					isMany: true
				}],
				superClass: ["di:Diagram"]
			},
			{
				name: "BPMNPlane",
				properties: [{
					name: "bpmnElement",
					isAttr: true,
					isReference: true,
					type: "bpmn:BaseElement",
					redefines: "di:DiagramElement#modelElement"
				}],
				superClass: ["di:Plane"]
			},
			{
				name: "BPMNShape",
				properties: [
					{
						name: "bpmnElement",
						isAttr: true,
						isReference: true,
						type: "bpmn:BaseElement",
						redefines: "di:DiagramElement#modelElement"
					},
					{
						name: "isHorizontal",
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "isExpanded",
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "isMarkerVisible",
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "label",
						type: "BPMNLabel"
					},
					{
						name: "isMessageVisible",
						isAttr: true,
						type: "Boolean"
					},
					{
						name: "participantBandKind",
						type: "ParticipantBandKind",
						isAttr: true
					},
					{
						name: "choreographyActivityShape",
						type: "BPMNShape",
						isAttr: true,
						isReference: true
					}
				],
				superClass: ["di:LabeledShape"]
			},
			{
				name: "BPMNEdge",
				properties: [
					{
						name: "label",
						type: "BPMNLabel"
					},
					{
						name: "bpmnElement",
						isAttr: true,
						isReference: true,
						type: "bpmn:BaseElement",
						redefines: "di:DiagramElement#modelElement"
					},
					{
						name: "sourceElement",
						isAttr: true,
						isReference: true,
						type: "di:DiagramElement",
						redefines: "di:Edge#source"
					},
					{
						name: "targetElement",
						isAttr: true,
						isReference: true,
						type: "di:DiagramElement",
						redefines: "di:Edge#target"
					},
					{
						name: "messageVisibleKind",
						type: "MessageVisibleKind",
						isAttr: true,
						"default": "initiating"
					}
				],
				superClass: ["di:LabeledEdge"]
			},
			{
				name: "BPMNLabel",
				properties: [{
					name: "labelStyle",
					type: "BPMNLabelStyle",
					isAttr: true,
					isReference: true,
					redefines: "di:DiagramElement#style"
				}],
				superClass: ["di:Label"]
			},
			{
				name: "BPMNLabelStyle",
				properties: [{
					name: "font",
					type: "dc:Font"
				}],
				superClass: ["di:Style"]
			}
		],
		enumerations: [{
			name: "ParticipantBandKind",
			literalValues: [
				{ name: "top_initiating" },
				{ name: "middle_initiating" },
				{ name: "bottom_initiating" },
				{ name: "top_non_initiating" },
				{ name: "middle_non_initiating" },
				{ name: "bottom_non_initiating" }
			]
		}, {
			name: "MessageVisibleKind",
			literalValues: [{ name: "initiating" }, { name: "non_initiating" }]
		}],
		associations: []
	},
	dc: {
		name: "DC",
		uri: "http://www.omg.org/spec/DD/20100524/DC",
		prefix: "dc",
		types: [
			{ name: "Boolean" },
			{ name: "Integer" },
			{ name: "Real" },
			{ name: "String" },
			{
				name: "Font",
				properties: [
					{
						name: "name",
						type: "String",
						isAttr: true
					},
					{
						name: "size",
						type: "Real",
						isAttr: true
					},
					{
						name: "isBold",
						type: "Boolean",
						isAttr: true
					},
					{
						name: "isItalic",
						type: "Boolean",
						isAttr: true
					},
					{
						name: "isUnderline",
						type: "Boolean",
						isAttr: true
					},
					{
						name: "isStrikeThrough",
						type: "Boolean",
						isAttr: true
					}
				]
			},
			{
				name: "Point",
				properties: [{
					name: "x",
					type: "Real",
					"default": "0",
					isAttr: true
				}, {
					name: "y",
					type: "Real",
					"default": "0",
					isAttr: true
				}]
			},
			{
				name: "Bounds",
				properties: [
					{
						name: "x",
						type: "Real",
						"default": "0",
						isAttr: true
					},
					{
						name: "y",
						type: "Real",
						"default": "0",
						isAttr: true
					},
					{
						name: "width",
						type: "Real",
						isAttr: true
					},
					{
						name: "height",
						type: "Real",
						isAttr: true
					}
				]
			}
		],
		associations: []
	},
	di: {
		name: "DI",
		uri: "http://www.omg.org/spec/DD/20100524/DI",
		prefix: "di",
		types: [
			{
				name: "DiagramElement",
				isAbstract: true,
				properties: [
					{
						name: "id",
						isAttr: true,
						isId: true,
						type: "String"
					},
					{
						name: "extension",
						type: "Extension"
					},
					{
						name: "owningDiagram",
						type: "Diagram",
						isReadOnly: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "owningElement",
						type: "DiagramElement",
						isReadOnly: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "modelElement",
						isReadOnly: true,
						isVirtual: true,
						isReference: true,
						type: "Element"
					},
					{
						name: "style",
						type: "Style",
						isReadOnly: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "ownedElement",
						type: "DiagramElement",
						isReadOnly: true,
						isMany: true,
						isVirtual: true
					}
				]
			},
			{
				name: "Node",
				isAbstract: true,
				superClass: ["DiagramElement"]
			},
			{
				name: "Edge",
				isAbstract: true,
				superClass: ["DiagramElement"],
				properties: [
					{
						name: "source",
						type: "DiagramElement",
						isReadOnly: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "target",
						type: "DiagramElement",
						isReadOnly: true,
						isVirtual: true,
						isReference: true
					},
					{
						name: "waypoint",
						isUnique: false,
						isMany: true,
						type: "dc:Point",
						xml: { serialize: "xsi:type" }
					}
				]
			},
			{
				name: "Diagram",
				isAbstract: true,
				properties: [
					{
						name: "id",
						isAttr: true,
						isId: true,
						type: "String"
					},
					{
						name: "rootElement",
						type: "DiagramElement",
						isReadOnly: true,
						isVirtual: true
					},
					{
						name: "name",
						isAttr: true,
						type: "String"
					},
					{
						name: "documentation",
						isAttr: true,
						type: "String"
					},
					{
						name: "resolution",
						isAttr: true,
						type: "Real"
					},
					{
						name: "ownedStyle",
						type: "Style",
						isReadOnly: true,
						isMany: true,
						isVirtual: true
					}
				]
			},
			{
				name: "Shape",
				isAbstract: true,
				superClass: ["Node"],
				properties: [{
					name: "bounds",
					type: "dc:Bounds"
				}]
			},
			{
				name: "Plane",
				isAbstract: true,
				superClass: ["Node"],
				properties: [{
					name: "planeElement",
					type: "DiagramElement",
					subsettedProperty: "DiagramElement-ownedElement",
					isMany: true
				}]
			},
			{
				name: "LabeledEdge",
				isAbstract: true,
				superClass: ["Edge"],
				properties: [{
					name: "ownedLabel",
					type: "Label",
					isReadOnly: true,
					subsettedProperty: "DiagramElement-ownedElement",
					isMany: true,
					isVirtual: true
				}]
			},
			{
				name: "LabeledShape",
				isAbstract: true,
				superClass: ["Shape"],
				properties: [{
					name: "ownedLabel",
					type: "Label",
					isReadOnly: true,
					subsettedProperty: "DiagramElement-ownedElement",
					isMany: true,
					isVirtual: true
				}]
			},
			{
				name: "Label",
				isAbstract: true,
				superClass: ["Node"],
				properties: [{
					name: "bounds",
					type: "dc:Bounds"
				}]
			},
			{
				name: "Style",
				isAbstract: true,
				properties: [{
					name: "id",
					isAttr: true,
					isId: true,
					type: "String"
				}]
			},
			{
				name: "Extension",
				properties: [{
					name: "values",
					isMany: true,
					type: "Element"
				}]
			}
		],
		associations: [],
		xml: { tagAlias: "lowerCase" }
	},
	bioc: {
		name: "bpmn.io colors for BPMN",
		uri: "http://bpmn.io/schema/bpmn/biocolor/1.0",
		prefix: "bioc",
		types: [{
			name: "ColoredShape",
			"extends": ["bpmndi:BPMNShape"],
			properties: [{
				name: "stroke",
				isAttr: true,
				type: "String"
			}, {
				name: "fill",
				isAttr: true,
				type: "String"
			}]
		}, {
			name: "ColoredEdge",
			"extends": ["bpmndi:BPMNEdge"],
			properties: [{
				name: "stroke",
				isAttr: true,
				type: "String"
			}, {
				name: "fill",
				isAttr: true,
				type: "String"
			}]
		}],
		enumerations: [],
		associations: []
	},
	color: {
		name: "BPMN in Color",
		uri: "http://www.omg.org/spec/BPMN/non-normative/color/1.0",
		prefix: "color",
		types: [
			{
				name: "ColoredLabel",
				"extends": ["bpmndi:BPMNLabel"],
				properties: [{
					name: "color",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "ColoredShape",
				"extends": ["bpmndi:BPMNShape"],
				properties: [{
					name: "background-color",
					isAttr: true,
					type: "String"
				}, {
					name: "border-color",
					isAttr: true,
					type: "String"
				}]
			},
			{
				name: "ColoredEdge",
				"extends": ["bpmndi:BPMNEdge"],
				properties: [{
					name: "border-color",
					isAttr: true,
					type: "String"
				}]
			}
		],
		enumerations: [],
		associations: []
	}
};
function SimpleBpmnModdle(additionalPackages, options) {
	return new BpmnModdle(assign({}, packages, additionalPackages), options);
}
// ../../node_modules/bpmn-js/lib/import/Util.js
function elementToString(e) {
	if (!e) return "<null>";
	return "<" + e.$type + (e.id ? " id=\"" + e.id : "") + "\" />";
}
// ../../node_modules/bpmn-js/lib/import/BpmnTreeWalker.js
init_dist();
function is(element, type) {
	return element.$instanceOf(type);
}
function findDisplayCandidate(definitions) {
	return find(definitions.rootElements, function(e) {
		return is(e, "bpmn:Process") || is(e, "bpmn:Collaboration");
	});
}
function BpmnTreeWalker(handler) {
	var handledElements = {};
	var deferred = [];
	var diMap = {};
	function contextual(fn, ctx) {
		return function(e) {
			fn(e, ctx);
		};
	}
	function handled(element) {
		handledElements[element.id] = element;
	}
	function isHandled(element) {
		return handledElements[element.id];
	}
	function visit(element, ctx) {
		if (element.gfx) throw new Error(`already rendered ${elementToString(element)}`);
		return handler.element(element, diMap[element.id], ctx);
	}
	function visitRoot(element, diagram) {
		return handler.root(element, diMap[element.id], diagram);
	}
	function visitIfDi(element, ctx) {
		try {
			var gfx = diMap[element.id] && visit(element, ctx);
			handled(element);
			return gfx;
		} catch (error) {
			logError(error.message, {
				element,
				error
			});
			console.error(`failed to import ${elementToString(element)}`, error);
		}
	}
	function logError(message, context) {
		handler.error(message, context);
	}
	var registerDi = this.registerDi = function registerDi(di) {
		var bpmnElement = di.bpmnElement;
		if (bpmnElement) {
			if (diMap[bpmnElement.id]) logError(`multiple DI elements defined for ${elementToString(bpmnElement)}`, { element: bpmnElement });
			else diMap[bpmnElement.id] = di;
		} else logError(`no bpmnElement referenced in ${elementToString(di)}`, { element: di });
	};
	function handleDiagram(diagram) {
		handlePlane(diagram.plane);
	}
	function handlePlane(plane) {
		registerDi(plane);
		forEach(plane.planeElement, handlePlaneElement);
	}
	function handlePlaneElement(planeElement) {
		registerDi(planeElement);
	}
	this.handleDefinitions = function handleDefinitions(definitions, diagram) {
		var diagrams = definitions.diagrams;
		if (diagram && diagrams.indexOf(diagram) === -1) throw new Error("diagram not part of <bpmn:Definitions />");
		if (!diagram && diagrams && diagrams.length) diagram = diagrams[0];
		if (!diagram) throw new Error("no diagram to display");
		diMap = {};
		handleDiagram(diagram);
		var plane = diagram.plane;
		if (!plane) throw new Error(`no plane for ${elementToString(diagram)}`);
		var rootElement = plane.bpmnElement;
		if (!rootElement) {
			rootElement = findDisplayCandidate(definitions);
			if (!rootElement) throw new Error("no process or collaboration to display");
			else {
				logError(`correcting missing bpmnElement on ${elementToString(plane)} to ${elementToString(rootElement)}`);
				plane.bpmnElement = rootElement;
				registerDi(plane);
			}
		}
		var ctx = visitRoot(rootElement, plane);
		if (is(rootElement, "bpmn:Process") || is(rootElement, "bpmn:SubProcess")) handleProcess(rootElement, ctx);
		else if (is(rootElement, "bpmn:Collaboration")) {
			handleCollaboration(rootElement, ctx);
			handleUnhandledProcesses(definitions.rootElements, ctx);
		} else throw new Error(`unsupported bpmnElement for ${elementToString(plane)}: ${elementToString(rootElement)}`);
		handleDeferred(deferred);
	};
	var handleDeferred = this.handleDeferred = function handleDeferred() {
		var fn;
		while (deferred.length) {
			fn = deferred.shift();
			fn();
		}
	};
	function handleProcess(process, context) {
		handleFlowElementsContainer(process, context);
		handleIoSpecification(process.ioSpecification, context);
		handleArtifacts(process.artifacts, context);
		handled(process);
	}
	function handleUnhandledProcesses(rootElements, ctx) {
		filter(rootElements, function(e) {
			return !isHandled(e) && is(e, "bpmn:Process") && e.laneSets;
		}).forEach(contextual(handleProcess, ctx));
	}
	function handleMessageFlow(messageFlow, context) {
		visitIfDi(messageFlow, context);
	}
	function handleMessageFlows(messageFlows, context) {
		forEach(messageFlows, contextual(handleMessageFlow, context));
	}
	function handleDataAssociation(association, context) {
		visitIfDi(association, context);
	}
	function handleDataInput(dataInput, context) {
		visitIfDi(dataInput, context);
	}
	function handleDataOutput(dataOutput, context) {
		visitIfDi(dataOutput, context);
	}
	function handleArtifact(artifact, context) {
		visitIfDi(artifact, context);
	}
	function handleArtifacts(artifacts, context) {
		forEach(artifacts, function(e) {
			if (is(e, "bpmn:Association")) deferred.push(function() {
				handleArtifact(e, context);
			});
			else handleArtifact(e, context);
		});
	}
	function handleIoSpecification(ioSpecification, context) {
		if (!ioSpecification) return;
		forEach(ioSpecification.dataInputs, contextual(handleDataInput, context));
		forEach(ioSpecification.dataOutputs, contextual(handleDataOutput, context));
	}
	var handleSubProcess = this.handleSubProcess = function handleSubProcess(subProcess, context) {
		handleFlowElementsContainer(subProcess, context);
		handleArtifacts(subProcess.artifacts, context);
	};
	function handleFlowNode(flowNode, context) {
		var childCtx = visitIfDi(flowNode, context);
		if (is(flowNode, "bpmn:SubProcess")) handleSubProcess(flowNode, childCtx || context);
		if (is(flowNode, "bpmn:Activity")) handleIoSpecification(flowNode.ioSpecification, context);
		deferred.push(function() {
			forEach(flowNode.dataInputAssociations, contextual(handleDataAssociation, context));
			forEach(flowNode.dataOutputAssociations, contextual(handleDataAssociation, context));
		});
	}
	function handleSequenceFlow(sequenceFlow, context) {
		visitIfDi(sequenceFlow, context);
	}
	function handleDataElement(dataObject, context) {
		visitIfDi(dataObject, context);
	}
	function handleLane(lane, context) {
		deferred.push(function() {
			var newContext = visitIfDi(lane, context);
			if (lane.childLaneSet) handleLaneSet(lane.childLaneSet, newContext || context);
			wireFlowNodeRefs(lane);
		});
	}
	function handleLaneSet(laneSet, context) {
		forEach(laneSet.lanes, contextual(handleLane, context));
	}
	function handleLaneSets(laneSets, context) {
		forEach(laneSets, contextual(handleLaneSet, context));
	}
	function handleFlowElementsContainer(container, context) {
		handleFlowElements(container.flowElements, context);
		if (container.laneSets) handleLaneSets(container.laneSets, context);
	}
	function handleFlowElements(flowElements, context) {
		forEach(flowElements, function(flowElement) {
			if (is(flowElement, "bpmn:SequenceFlow")) deferred.push(function() {
				handleSequenceFlow(flowElement, context);
			});
			else if (is(flowElement, "bpmn:BoundaryEvent")) deferred.unshift(function() {
				handleFlowNode(flowElement, context);
			});
			else if (is(flowElement, "bpmn:FlowNode")) handleFlowNode(flowElement, context);
			else if (is(flowElement, "bpmn:DataObject")) {} else if (is(flowElement, "bpmn:DataStoreReference")) handleDataElement(flowElement, context);
			else if (is(flowElement, "bpmn:DataObjectReference")) handleDataElement(flowElement, context);
			else logError(`unrecognized flowElement ${elementToString(flowElement)} in context ${elementToString(context && context.businessObject)}`, {
				element: flowElement,
				context
			});
		});
	}
	function handleParticipant(participant, context) {
		var newCtx = visitIfDi(participant, context);
		var process = participant.processRef;
		if (process) handleProcess(process, newCtx || context);
	}
	function handleCollaboration(collaboration, context) {
		forEach(collaboration.participants, contextual(handleParticipant, context));
		deferred.push(function() {
			handleMessageFlows(collaboration.messageFlows, context);
		});
		handleArtifacts(collaboration.artifacts, context);
	}
	function wireFlowNodeRefs(lane) {
		forEach(lane.flowNodeRef, function(flowNode) {
			var lanes = flowNode.get("lanes");
			if (lanes) lanes.push(lane);
		});
	}
}
// ../../node_modules/bpmn-js/lib/import/Importer.js
init_dist();
function importBpmnDiagram(diagram, definitions, bpmnDiagram) {
	var importer, eventBus, canvas;
	var error, warnings = [];
	function render(definitions, bpmnDiagram) {
		var walker = new BpmnTreeWalker({
			root: function(element, di) {
				return importer.add(element, di);
			},
			element: function(element, di, parentShape) {
				return importer.add(element, di, parentShape);
			},
			error: function(message, context) {
				warnings.push({
					message,
					context
				});
			}
		});
		bpmnDiagram = bpmnDiagram || definitions.diagrams && definitions.diagrams[0];
		var diagramsToImport = getDiagramsToImport(definitions, bpmnDiagram);
		if (!diagramsToImport) throw new Error("no diagram to display");
		forEach(diagramsToImport, function(diagram) {
			walker.handleDefinitions(definitions, diagram);
		});
		var rootId = bpmnDiagram.plane.bpmnElement.id;
		canvas.setRootElement(canvas.findRoot(rootId + "_plane") || canvas.findRoot(rootId));
	}
	return new Promise(function(resolve, reject) {
		try {
			importer = diagram.get("bpmnImporter");
			eventBus = diagram.get("eventBus");
			canvas = diagram.get("canvas");
			eventBus.fire("import.render.start", { definitions });
			render(definitions, bpmnDiagram);
			eventBus.fire("import.render.complete", {
				error,
				warnings
			});
			return resolve({ warnings });
		} catch (e) {
			e.warnings = warnings;
			return reject(e);
		}
	});
}
function getDiagramsToImport(definitions, bpmnDiagram) {
	if (!bpmnDiagram || !bpmnDiagram.plane) return;
	var bpmnElement = bpmnDiagram.plane.bpmnElement, rootElement = bpmnElement;
	if (!is$1(bpmnElement, "bpmn:Process") && !is$1(bpmnElement, "bpmn:Collaboration")) rootElement = findRootProcess(bpmnElement);
	var collaboration;
	if (is$1(rootElement, "bpmn:Collaboration")) collaboration = rootElement;
	else collaboration = find(definitions.rootElements, function(element) {
		if (!is$1(element, "bpmn:Collaboration")) return;
		return find(element.participants, function(participant) {
			return participant.processRef === rootElement;
		});
	});
	var rootElements = [rootElement];
	if (collaboration) {
		rootElements = map$1(collaboration.participants, function(participant) {
			return participant.processRef;
		});
		rootElements.push(collaboration);
	}
	var allChildren = selfAndAllFlowElements(rootElements);
	var diagramsToImport = [bpmnDiagram];
	var handledElements = [bpmnElement];
	forEach(definitions.diagrams, function(diagram) {
		if (!diagram.plane) return;
		var businessObject = diagram.plane.bpmnElement;
		if (allChildren.indexOf(businessObject) !== -1 && handledElements.indexOf(businessObject) === -1) {
			diagramsToImport.push(diagram);
			handledElements.push(businessObject);
		}
	});
	return diagramsToImport;
}
function selfAndAllFlowElements(elements) {
	var result = [];
	forEach(elements, function(element) {
		if (!element) return;
		result.push(element);
		result = result.concat(selfAndAllFlowElements(element.flowElements));
	});
	return result;
}
function findRootProcess(element) {
	var parent = element;
	while (parent) {
		if (is$1(parent, "bpmn:Process")) return parent;
		parent = parent.$parent;
	}
}
var BPMNIO_IMG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 14.02 5.57\" width=\"53\" height=\"21\"><path fill=\"currentColor\" d=\"M1.88.92v.14c0 .41-.13.68-.4.8.33.14.46.44.46.86v.33c0 .61-.33.95-.95.95H0V0h.95c.65 0 .93.3.93.92zM.63.57v1.06h.24c.24 0 .38-.1.38-.43V.98c0-.28-.1-.4-.32-.4zm0 1.63v1.22h.36c.2 0 .32-.1.32-.39v-.35c0-.37-.12-.48-.4-.48H.63zM4.18.99v.52c0 .64-.31.98-.94.98h-.3V4h-.62V0h.92c.63 0 .94.35.94.99zM2.94.57v1.35h.3c.2 0 .3-.09.3-.37v-.6c0-.29-.1-.38-.3-.38h-.3zm2.89 2.27L6.25 0h.88v4h-.6V1.12L6.1 3.99h-.6l-.46-2.82v2.82h-.55V0h.87zM8.14 1.1V4h-.56V0h.79L9 2.4V0h.56v4h-.64zm2.49 2.29v.6h-.6v-.6zM12.12 1c0-.63.33-1 .95-1 .61 0 .95.37.95 1v2.04c0 .64-.34 1-.95 1-.62 0-.95-.37-.95-1zm.62 2.08c0 .28.13.39.33.39s.32-.1.32-.4V.98c0-.29-.12-.4-.32-.4s-.33.11-.33.4z\"/><path fill=\"currentColor\" d=\"M0 4.53h14.02v1.04H0zM11.08 0h.63v.62h-.63zm.63 4V1h-.63v2.98z\"/></svg>";
var LOGO_STYLES = { verticalAlign: "middle" };
var LINK_STYLES = { "color": "#404040" };
var LIGHTBOX_STYLES = {
	"zIndex": "1001",
	"position": "fixed",
	"top": "0",
	"left": "0",
	"right": "0",
	"bottom": "0"
};
var BACKDROP_STYLES = {
	"width": "100%",
	"height": "100%",
	"background": "rgba(40,40,40,0.2)"
};
var NOTICE_STYLES = {
	"position": "absolute",
	"left": "50%",
	"top": "40%",
	"transform": "translate(-50%)",
	"width": "260px",
	"padding": "10px",
	"background": "white",
	"boxShadow": "0 1px 4px rgba(0,0,0,0.3)",
	"fontFamily": "Helvetica, Arial, sans-serif",
	"fontSize": "14px",
	"display": "flex",
	"lineHeight": "1.3"
};
var LIGHTBOX_MARKUP = "<div class=\"bjs-powered-by-lightbox\"><div class=\"backdrop\"></div><div class=\"notice\"><a href=\"https://bpmn.io\" target=\"_blank\" rel=\"noopener\" class=\"link\">" + BPMNIO_IMG + "</a><span>Web-based tooling for BPMN, DMN and forms powered by <a href=\"https://bpmn.io\" target=\"_blank\" rel=\"noopener\">bpmn.io</a>.</span></div></div>";
var lightbox;
function createLightbox() {
	lightbox = domify(LIGHTBOX_MARKUP);
	assign$1(lightbox, LIGHTBOX_STYLES);
	assign$1(query("svg", lightbox), LOGO_STYLES);
	assign$1(query(".backdrop", lightbox), BACKDROP_STYLES);
	assign$1(query(".notice", lightbox), NOTICE_STYLES);
	assign$1(query(".link", lightbox), LINK_STYLES, {
		"margin": "15px 20px 15px 10px",
		"alignSelf": "center"
	});
}
function open() {
	if (!lightbox) {
		createLightbox();
		delegate.bind(lightbox, ".backdrop", "click", function(event) {
			document.body.removeChild(lightbox);
		});
	}
	document.body.appendChild(lightbox);
}
// ../../node_modules/bpmn-js/lib/BaseViewer.js
init_dist();
var EXPORT_PADDING = 5;
var OUTLINE_HIDDEN_CLS = "djs-outline-hidden";
function BaseViewer(options) {
	options = assign({}, DEFAULT_OPTIONS, options);
	this._moddle = this._createModdle(options);
	this._container = this._createContainer(options);
	this._init(this._container, this._moddle, options);
	addProjectLogo(this._container);
}
e(BaseViewer, Diagram);
BaseViewer.prototype.importXML = async function importXML(xml, bpmnDiagram) {
	const self = this;
	function ParseCompleteEvent(data) {
		return self.get("eventBus").createEvent(data);
	}
	let aggregatedWarnings = [];
	try {
		xml = this._emit("import.parse.start", { xml }) || xml;
		let parseResult;
		try {
			parseResult = await this._moddle.fromXML(xml, "bpmn:Definitions");
		} catch (error) {
			this._emit("import.parse.complete", { error });
			throw error;
		}
		let definitions = parseResult.rootElement;
		const references = parseResult.references;
		const parseWarnings = parseResult.warnings;
		const elementsById = parseResult.elementsById;
		aggregatedWarnings = aggregatedWarnings.concat(parseWarnings);
		definitions = this._emit("import.parse.complete", ParseCompleteEvent({
			error: null,
			definitions,
			elementsById,
			references,
			warnings: aggregatedWarnings
		})) || definitions;
		const importResult = await this.importDefinitions(definitions, bpmnDiagram);
		aggregatedWarnings = aggregatedWarnings.concat(importResult.warnings);
		this._emit("import.done", {
			error: null,
			warnings: aggregatedWarnings
		});
		return { warnings: aggregatedWarnings };
	} catch (err) {
		let error = err;
		aggregatedWarnings = aggregatedWarnings.concat(error.warnings || []);
		addWarningsToError(error, aggregatedWarnings);
		error = checkValidationError(error);
		this._emit("import.done", {
			error,
			warnings: error.warnings
		});
		throw error;
	}
};
BaseViewer.prototype.importDefinitions = async function importDefinitions(definitions, bpmnDiagram) {
	this._setDefinitions(definitions);
	return { warnings: (await this.open(bpmnDiagram)).warnings };
};
BaseViewer.prototype.open = async function open(bpmnDiagramOrId) {
	const definitions = this._definitions;
	let bpmnDiagram = bpmnDiagramOrId;
	if (!definitions) {
		const error = new Error("no XML imported");
		addWarningsToError(error, []);
		throw error;
	}
	if (typeof bpmnDiagramOrId === "string") {
		bpmnDiagram = findBPMNDiagram(definitions, bpmnDiagramOrId);
		if (!bpmnDiagram) {
			const error = new Error("BPMNDiagram <" + bpmnDiagramOrId + "> not found");
			addWarningsToError(error, []);
			throw error;
		}
	}
	try {
		this.clear();
	} catch (error) {
		addWarningsToError(error, []);
		throw error;
	}
	const { warnings } = await importBpmnDiagram(this, definitions, bpmnDiagram);
	return { warnings };
};
BaseViewer.prototype.saveXML = async function saveXML(options) {
	options = options || {};
	let definitions = this._definitions, error, xml;
	try {
		if (!definitions) throw new Error("no definitions loaded");
		definitions = this._emit("saveXML.start", { definitions }) || definitions;
		xml = (await this._moddle.toXML(definitions, options)).xml;
		xml = this._emit("saveXML.serialized", { xml }) || xml;
	} catch (err) {
		error = err;
	}
	const result = error ? { error } : { xml };
	this._emit("saveXML.done", result);
	if (error) throw error;
	return result;
};
BaseViewer.prototype.saveSVG = async function saveSVG() {
	this._emit("saveSVG.start");
	let svg, err;
	try {
		const canvas = this.get("canvas");
		const contentNode = canvas.getActiveLayer(), defsNode = query(":scope > defs", canvas._svg);
		const contents = innerSVG(contentNode), defs = defsNode ? "<defs>" + innerSVG(defsNode) + "</defs>" : "";
		const container = canvas.getContainer();
		classes(container).add(OUTLINE_HIDDEN_CLS);
		let bbox;
		try {
			bbox = contentNode.getBBox();
		} finally {
			classes(container).remove(OUTLINE_HIDDEN_CLS);
		}
		const x = bbox.x - EXPORT_PADDING, y = bbox.y - EXPORT_PADDING, width = bbox.width + 10, height = bbox.height + 10;
		svg = "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<!-- created with bpmn-js / http://bpmn.io -->\n<!DOCTYPE svg PUBLIC \"-//W3C//DTD SVG 1.1//EN\" \"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd\">\n<svg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" width=\"" + width + "\" height=\"" + height + "\" viewBox=\"" + x + " " + y + " " + width + " " + height + "\" version=\"1.1\">" + defs + contents + "</svg>";
	} catch (e) {
		err = e;
	}
	this._emit("saveSVG.done", {
		error: err,
		svg
	});
	if (err) throw err;
	return { svg };
};
BaseViewer.prototype._setDefinitions = function(definitions) {
	this._definitions = definitions;
};
BaseViewer.prototype.getModules = function() {
	return this._modules;
};
BaseViewer.prototype.clear = function() {
	if (!this.getDefinitions()) return;
	Diagram.prototype.clear.call(this);
};
BaseViewer.prototype.destroy = function() {
	Diagram.prototype.destroy.call(this);
	remove(this._container);
};
BaseViewer.prototype.on = function(events, priority, callback, that) {
	return this.get("eventBus").on(events, priority, callback, that);
};
BaseViewer.prototype.off = function(events, callback) {
	this.get("eventBus").off(events, callback);
};
BaseViewer.prototype.attachTo = function(parentNode) {
	if (!parentNode) throw new Error("parentNode required");
	this.detach();
	if (parentNode.get && parentNode.constructor.prototype.jquery) parentNode = parentNode.get(0);
	if (typeof parentNode === "string") parentNode = query(parentNode);
	parentNode.appendChild(this._container);
	this._emit("attach", {});
	this.get("canvas").resized();
};
BaseViewer.prototype.getDefinitions = function() {
	return this._definitions;
};
BaseViewer.prototype.detach = function() {
	const container = this._container, parentNode = container.parentNode;
	if (!parentNode) return;
	this._emit("detach", {});
	parentNode.removeChild(container);
};
BaseViewer.prototype._init = function(container, moddle, options) {
	const baseModules = options.modules || this.getModules(options), additionalModules = options.additionalModules || [], staticModules = [{
		bpmnjs: ["value", this],
		moddle: ["value", moddle]
	}];
	const diagramModules = [].concat(staticModules, baseModules, additionalModules);
	const diagramOptions = assign(omit(options, ["additionalModules"]), {
		canvas: assign({}, options.canvas, { container }),
		modules: diagramModules
	});
	Diagram.call(this, diagramOptions);
	if (options && options.container) this.attachTo(options.container);
};
BaseViewer.prototype._emit = function(type, event) {
	return this.get("eventBus").fire(type, event);
};
BaseViewer.prototype._createContainer = function(options) {
	const container = domify("<div class=\"bjs-container bio-theme-parent\"></div>");
	assign$1(container, {
		width: ensureUnit(options.width),
		height: ensureUnit(options.height),
		position: options.position
	});
	return container;
};
BaseViewer.prototype._createModdle = function(options) {
	return new SimpleBpmnModdle(assign({}, this._moddleExtensions, options.moddleExtensions));
};
BaseViewer.prototype._modules = [];
function addWarningsToError(err, warningsAry) {
	err.warnings = warningsAry;
	return err;
}
function checkValidationError(err) {
	const match = /unparsable content <([^>]+)> detected([\s\S]*)$/.exec(err.message);
	if (match) err.message = "unparsable content <" + match[1] + "> detected; this may indicate an invalid BPMN 2.0 diagram file" + match[2];
	return err;
}
var DEFAULT_OPTIONS = {
	width: "100%",
	height: "100%",
	position: "relative"
};
function ensureUnit(val) {
	return val + (isNumber(val) ? "px" : "");
}
function findBPMNDiagram(definitions, diagramId) {
	if (!diagramId) return null;
	return find(definitions.diagrams, function(element) {
		return element.id === diagramId;
	}) || null;
}
function addProjectLogo(container) {
	const linkMarkup = "<a href=\"http://bpmn.io\" target=\"_blank\" class=\"bjs-powered-by\" title=\"Powered by bpmn.io\" >" + BPMNIO_IMG + "</a>";
	const linkElement = domify(linkMarkup);
	assign$1(query("svg", linkElement), LOGO_STYLES);
	assign$1(linkElement, LINK_STYLES, {
		position: "absolute",
		bottom: "15px",
		right: "15px",
		zIndex: "100"
	});
	container.appendChild(linkElement);
	event.bind(linkElement, "click", function(event) {
		open();
		event.preventDefault();
	});
}
// ../../node_modules/bpmn-js/lib/util/DiUtil.js
init_dist();
function isExpanded(element, di) {
	if (is$1(element, "bpmn:CallActivity")) return false;
	if (is$1(element, "bpmn:SubProcess")) {
		di = di || getDi(element);
		if (di && is$1(di, "bpmndi:BPMNPlane")) return true;
		return di && !!di.isExpanded;
	}
	if (is$1(element, "bpmn:Participant")) return !!getBusinessObject(element).processRef;
	return true;
}
function isHorizontal(element) {
	if (!is$1(element, "bpmn:Participant") && !is$1(element, "bpmn:Lane")) return;
	var isHorizontal = getDi(element).isHorizontal;
	if (isHorizontal === void 0) return true;
	return isHorizontal;
}
function isInterrupting$1(element) {
	return element && getBusinessObject(element).isInterrupting !== false;
}
function isEventSubProcess$1(element) {
	return element && !!getBusinessObject(element).triggeredByEvent;
}
function hasEventDefinition(element, eventType) {
	var eventDefinitions = getBusinessObject(element).eventDefinitions;
	return some(eventDefinitions, function(event) {
		return is$1(event, eventType);
	});
}
function hasErrorEventDefinition(element) {
	return hasEventDefinition(element, "bpmn:ErrorEventDefinition");
}
function hasEscalationEventDefinition(element) {
	return hasEventDefinition(element, "bpmn:EscalationEventDefinition");
}
function hasCompensateEventDefinition(element) {
	return hasEventDefinition(element, "bpmn:CompensateEventDefinition");
}
// ../../node_modules/bpmn-js/lib/util/AnnotationUtil.js
init_dist();
function getElementAnnotations(element) {
	let result = [];
	forEach(element.incoming, (connection) => {
		if (is$1(connection, "bpmn:Association") && is$1(connection.source, "bpmn:TextAnnotation")) result.push({
			annotation: connection.source,
			association: connection
		});
	});
	forEach(element.outgoing, (connection) => {
		if (is$1(connection, "bpmn:Association") && is$1(connection.target, "bpmn:TextAnnotation")) result.push({
			annotation: connection.target,
			association: connection
		});
	});
	return result;
}
function collectElementsAnnotations(elements) {
	const result = new Map();
	forEach(selfAndChildren(elements, true, -1), (element) => {
		forEach(getElementAnnotations(element), (entry) => {
			if (!result.has(entry.annotation)) result.set(entry.annotation, {
				annotation: entry.annotation,
				associations: []
			});
			result.get(entry.annotation).associations.push(entry.association);
		});
	});
	return [...result.values()];
}
// ../../node_modules/bpmn-js/lib/draw/BpmnRenderUtil.js
init_dist();
var black = "hsl(225, 10%, 15%)";
function isTypedEvent$2(event, eventDefinitionType) {
	return some(event.eventDefinitions, function(definition) {
		return definition.$type === eventDefinitionType;
	});
}
function isThrowEvent(event) {
	return event.$type === "bpmn:IntermediateThrowEvent" || event.$type === "bpmn:EndEvent";
}
function isCollection(element) {
	var dataObject = element.dataObjectRef;
	return element.isCollection || dataObject && dataObject.isCollection;
}
function getFillColor(element, defaultColor, overrideColor) {
	var di = getDi(element);
	return overrideColor || di.get("color:background-color") || di.get("bioc:fill") || defaultColor || "white";
}
function getStrokeColor(element, defaultColor, overrideColor) {
	var di = getDi(element);
	return overrideColor || di.get("color:border-color") || di.get("bioc:stroke") || defaultColor || "hsl(225, 10%, 15%)";
}
function getLabelColor(element, defaultColor, defaultStrokeColor, overrideColor) {
	var label = getDi(element).get("label");
	return overrideColor || label && label.get("color:color") || defaultColor || getStrokeColor(element, defaultStrokeColor);
}
function getCirclePath(shape) {
	var cx = shape.x + shape.width / 2, cy = shape.y + shape.height / 2, radius = shape.width / 2;
	var circlePath = [
		[
			"M",
			cx,
			cy
		],
		[
			"m",
			0,
			-radius
		],
		[
			"a",
			radius,
			radius,
			0,
			1,
			1,
			0,
			2 * radius
		],
		[
			"a",
			radius,
			radius,
			0,
			1,
			1,
			0,
			-2 * radius
		],
		["z"]
	];
	return componentsToPath(circlePath);
}
function getRoundRectPath(shape, borderRadius) {
	var x = shape.x, y = shape.y, width = shape.width, height = shape.height;
	var roundRectPath = [
		[
			"M",
			x + borderRadius,
			y
		],
		[
			"l",
			width - borderRadius * 2,
			0
		],
		[
			"a",
			borderRadius,
			borderRadius,
			0,
			0,
			1,
			borderRadius,
			borderRadius
		],
		[
			"l",
			0,
			height - borderRadius * 2
		],
		[
			"a",
			borderRadius,
			borderRadius,
			0,
			0,
			1,
			-borderRadius,
			borderRadius
		],
		[
			"l",
			borderRadius * 2 - width,
			0
		],
		[
			"a",
			borderRadius,
			borderRadius,
			0,
			0,
			1,
			-borderRadius,
			-borderRadius
		],
		[
			"l",
			0,
			borderRadius * 2 - height
		],
		[
			"a",
			borderRadius,
			borderRadius,
			0,
			0,
			1,
			borderRadius,
			-borderRadius
		],
		["z"]
	];
	return componentsToPath(roundRectPath);
}
function getDiamondPath(shape) {
	var width = shape.width, height = shape.height, x = shape.x, y = shape.y, halfWidth = width / 2, halfHeight = height / 2;
	var diamondPath = [
		[
			"M",
			x + halfWidth,
			y
		],
		[
			"l",
			halfWidth,
			halfHeight
		],
		[
			"l",
			-halfWidth,
			halfHeight
		],
		[
			"l",
			-halfWidth,
			-halfHeight
		],
		["z"]
	];
	return componentsToPath(diamondPath);
}
function getRectPath(shape) {
	var x = shape.x, y = shape.y, width = shape.width, height = shape.height;
	var rectPath = [
		[
			"M",
			x,
			y
		],
		[
			"l",
			width,
			0
		],
		[
			"l",
			0,
			height
		],
		[
			"l",
			-width,
			0
		],
		["z"]
	];
	return componentsToPath(rectPath);
}
function getBounds(bounds, overrides = {}) {
	return {
		width: getWidth(bounds, overrides),
		height: getHeight(bounds, overrides)
	};
}
function getWidth(bounds, overrides = {}) {
	return has(overrides, "width") ? overrides.width : bounds.width;
}
function getHeight(bounds, overrides = {}) {
	return has(overrides, "height") ? overrides.height : bounds.height;
}
// ../../node_modules/bpmn-js/lib/draw/BpmnRenderer.js
init_dist();
var markerIds = new Ids();
var ELEMENT_LABEL_DISTANCE = 10;
var MESSAGE_FLOW_MARKER_HEIGHT = 14;
var INNER_OUTER_DIST = 3;
var PARTICIPANT_STROKE_WIDTH = 1.5;
var TASK_BORDER_RADIUS = 10;
var EXTERNAL_LABEL_BORDER_RADIUS = 4;
var DEFAULT_OPACITY = .95;
var FULL_OPACITY = 1;
var LOW_OPACITY = .25;
function BpmnRenderer(config, eventBus, styles, pathMap, canvas, textRenderer, priority) {
	BaseRenderer.call(this, eventBus, priority);
	var defaultFillColor = config && config.defaultFillColor, defaultStrokeColor = config && config.defaultStrokeColor, defaultLabelColor = config && config.defaultLabelColor;
	function shapeStyle(attrs) {
		return styles.computeStyle(attrs, {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			stroke: black,
			strokeWidth: 2,
			fill: "white"
		});
	}
	function lineStyle(attrs) {
		return styles.computeStyle(attrs, ["no-fill"], {
			strokeLinecap: "round",
			strokeLinejoin: "round",
			stroke: black,
			strokeWidth: 2
		});
	}
	function addMarker(id, options) {
		var { ref = {
			x: 0,
			y: 0
		}, scale = 1, element, parentGfx = canvas._svg } = options;
		var marker = create("marker", {
			id,
			viewBox: "0 0 20 20",
			refX: ref.x,
			refY: ref.y,
			markerWidth: 20 * scale,
			markerHeight: 20 * scale,
			orient: "auto"
		});
		append(marker, element);
		var defs = query(":scope > defs", parentGfx);
		if (!defs) {
			defs = create("defs");
			append(parentGfx, defs);
		}
		append(defs, marker);
	}
	function marker(parentGfx, type, fill, stroke) {
		var id = markerIds.nextPrefixed("marker-");
		createMarker(parentGfx, id, type, fill, stroke);
		return "url(#" + id + ")";
	}
	function createMarker(parentGfx, id, type, fill, stroke) {
		if (type === "sequenceflow-end") addMarker(id, {
			element: create("path", {
				d: "M 1 5 L 11 10 L 1 15 Z",
				...shapeStyle({
					fill: stroke,
					stroke,
					strokeWidth: 1
				})
			}),
			ref: {
				x: 11,
				y: 10
			},
			scale: .5,
			parentGfx
		});
		if (type === "messageflow-start") addMarker(id, {
			element: create("circle", {
				cx: 6,
				cy: 6,
				r: 3.5,
				...shapeStyle({
					fill,
					stroke,
					strokeWidth: 1,
					strokeDasharray: [1e4, 1]
				})
			}),
			ref: {
				x: 6,
				y: 6
			},
			parentGfx
		});
		if (type === "messageflow-end") addMarker(id, {
			element: create("path", {
				d: "m 1 5 l 0 -3 l 7 3 l -7 3 z",
				...shapeStyle({
					fill,
					stroke,
					strokeWidth: 1,
					strokeDasharray: [1e4, 1]
				})
			}),
			ref: {
				x: 8.5,
				y: 5
			},
			parentGfx
		});
		if (type === "association-start") addMarker(id, {
			element: create("path", {
				d: "M 11 5 L 1 10 L 11 15",
				...lineStyle({
					fill: "none",
					stroke,
					strokeWidth: 1.5,
					strokeDasharray: [1e4, 1]
				})
			}),
			ref: {
				x: 1,
				y: 10
			},
			scale: .5,
			parentGfx
		});
		if (type === "association-end") addMarker(id, {
			element: create("path", {
				d: "M 1 5 L 11 10 L 1 15",
				...lineStyle({
					fill: "none",
					stroke,
					strokeWidth: 1.5,
					strokeDasharray: [1e4, 1]
				})
			}),
			ref: {
				x: 11,
				y: 10
			},
			scale: .5,
			parentGfx
		});
		if (type === "conditional-flow-marker") addMarker(id, {
			element: create("path", {
				d: "M 0 10 L 8 6 L 16 10 L 8 14 Z",
				...shapeStyle({
					fill,
					stroke
				})
			}),
			ref: {
				x: -1,
				y: 10
			},
			scale: .5,
			parentGfx
		});
		if (type === "conditional-default-flow-marker") addMarker(id, {
			element: create("path", {
				d: "M 6 4 L 10 16",
				...shapeStyle({
					stroke,
					fill: "none"
				})
			}),
			ref: {
				x: 0,
				y: 10
			},
			scale: .5,
			parentGfx
		});
	}
	function drawCircle(parentGfx, width, height, offset, attrs = {}) {
		if (isObject$3(offset)) {
			attrs = offset;
			offset = 0;
		}
		offset = offset || 0;
		attrs = shapeStyle(attrs);
		var cx = width / 2, cy = height / 2;
		var circle = create("circle", {
			cx,
			cy,
			r: Math.round((width + height) / 4 - offset),
			...attrs
		});
		append(parentGfx, circle);
		return circle;
	}
	function drawRect(parentGfx, width, height, r, offset, attrs) {
		if (isObject$3(offset)) {
			attrs = offset;
			offset = 0;
		}
		offset = offset || 0;
		attrs = shapeStyle(attrs);
		var rect = create("rect", {
			x: offset,
			y: offset,
			width: width - offset * 2,
			height: height - offset * 2,
			rx: r,
			ry: r,
			...attrs
		});
		append(parentGfx, rect);
		return rect;
	}
	function drawDiamond(parentGfx, width, height, attrs) {
		var x_2 = width / 2;
		var y_2 = height / 2;
		var pointsString = [
			{
				x: x_2,
				y: 0
			},
			{
				x: width,
				y: y_2
			},
			{
				x: x_2,
				y: height
			},
			{
				x: 0,
				y: y_2
			}
		].map(function(point) {
			return point.x + "," + point.y;
		}).join(" ");
		attrs = shapeStyle(attrs);
		var polygon = create("polygon", {
			...attrs,
			points: pointsString
		});
		append(parentGfx, polygon);
		return polygon;
	}
	function drawLine(parentGfx, waypoints, attrs, radius) {
		attrs = lineStyle(attrs);
		var line = createLine(waypoints, attrs, radius);
		append(parentGfx, line);
		return line;
	}
	function drawConnectionSegments(parentGfx, waypoints, attrs) {
		return drawLine(parentGfx, waypoints, attrs, 5);
	}
	function drawPath(parentGfx, d, attrs) {
		attrs = lineStyle(attrs);
		var path = create("path", {
			...attrs,
			d
		});
		append(parentGfx, path);
		return path;
	}
	function drawMarker(type, parentGfx, path, attrs) {
		return drawPath(parentGfx, path, assign({ "data-marker": type }, attrs));
	}
	function renderer(type) {
		return handlers[type];
	}
	function as(type) {
		return function(parentGfx, element, attrs) {
			return renderer(type)(parentGfx, element, attrs);
		};
	}
	var eventIconRenderers = {
		"bpmn:MessageEventDefinition": function(parentGfx, element, attrs = {}, isThrowing) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_MESSAGE", {
				xScaleFactor: .9,
				yScaleFactor: .9,
				containerWidth: attrs.width || element.width,
				containerHeight: attrs.height || element.height,
				position: {
					mx: .235,
					my: .315
				}
			}), {
				fill: isThrowing ? getStrokeColor(element, defaultStrokeColor, attrs.stroke) : getFillColor(element, defaultFillColor, attrs.fill),
				stroke: isThrowing ? getFillColor(element, defaultFillColor, attrs.fill) : getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
		},
		"bpmn:TimerEventDefinition": function(parentGfx, element, attrs = {}) {
			var baseWidth = attrs.width || element.width;
			var baseHeight = attrs.height || element.height;
			var strokeWidth = attrs.width ? 1 : 2;
			var circle = drawCircle(parentGfx, baseWidth, baseHeight, .2 * baseHeight, {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth
			});
			drawPath(parentGfx, pathMap.getScaledPath("EVENT_TIMER_WH", {
				xScaleFactor: .75,
				yScaleFactor: .75,
				containerWidth: baseWidth,
				containerHeight: baseHeight,
				position: {
					mx: .5,
					my: .5
				}
			}), {
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth
			});
			for (var i = 0; i < 12; i++) {
				var linePathData = pathMap.getScaledPath("EVENT_TIMER_LINE", {
					xScaleFactor: .75,
					yScaleFactor: .75,
					containerWidth: baseWidth,
					containerHeight: baseHeight,
					position: {
						mx: .5,
						my: .5
					}
				});
				var width = baseWidth / 2, height = baseHeight / 2;
				drawPath(parentGfx, linePathData, {
					strokeWidth: 1,
					stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
					transform: "rotate(" + i * 30 + "," + height + "," + width + ")"
				});
			}
			return circle;
		},
		"bpmn:EscalationEventDefinition": function(parentGfx, event, attrs = {}, isThrowing) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_ESCALATION", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: attrs.width || event.width,
				containerHeight: attrs.height || event.height,
				position: {
					mx: .5,
					my: .2
				}
			}), {
				fill: isThrowing ? getStrokeColor(event, defaultStrokeColor, attrs.stroke) : getFillColor(event, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
		},
		"bpmn:ConditionalEventDefinition": function(parentGfx, event, attrs = {}) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_CONDITIONAL", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: attrs.width || event.width,
				containerHeight: attrs.height || event.height,
				position: {
					mx: .5,
					my: .222
				}
			}), {
				fill: getFillColor(event, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
		},
		"bpmn:LinkEventDefinition": function(parentGfx, event, attrs = {}, isThrowing) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_LINK", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: event.width,
				containerHeight: event.height,
				position: {
					mx: .57,
					my: .263
				}
			}), {
				fill: isThrowing ? getStrokeColor(event, defaultStrokeColor, attrs.stroke) : getFillColor(event, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
		},
		"bpmn:ErrorEventDefinition": function(parentGfx, event, attrs = {}, isThrowing) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_ERROR", {
				xScaleFactor: 1.1,
				yScaleFactor: 1.1,
				containerWidth: attrs.width || event.width,
				containerHeight: attrs.height || event.height,
				position: {
					mx: .2,
					my: .722
				}
			}), {
				fill: isThrowing ? getStrokeColor(event, defaultStrokeColor, attrs.stroke) : getFillColor(event, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
		},
		"bpmn:CancelEventDefinition": function(parentGfx, event, attrs = {}, isThrowing) {
			var path = drawPath(parentGfx, pathMap.getScaledPath("EVENT_CANCEL_45", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: event.width,
				containerHeight: event.height,
				position: {
					mx: .638,
					my: -.055
				}
			}), {
				fill: isThrowing ? getStrokeColor(event, defaultStrokeColor, attrs.stroke) : "none",
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			rotate(path, 45);
			return path;
		},
		"bpmn:CompensateEventDefinition": function(parentGfx, event, attrs = {}, isThrowing) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_COMPENSATION", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: attrs.width || event.width,
				containerHeight: attrs.height || event.height,
				position: {
					mx: .22,
					my: .5
				}
			}), {
				fill: isThrowing ? getStrokeColor(event, defaultStrokeColor, attrs.stroke) : getFillColor(event, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
		},
		"bpmn:SignalEventDefinition": function(parentGfx, event, attrs = {}, isThrowing) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_SIGNAL", {
				xScaleFactor: .9,
				yScaleFactor: .9,
				containerWidth: attrs.width || event.width,
				containerHeight: attrs.height || event.height,
				position: {
					mx: .5,
					my: .2
				}
			}), {
				strokeWidth: 1,
				fill: isThrowing ? getStrokeColor(event, defaultStrokeColor, attrs.stroke) : getFillColor(event, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke)
			});
		},
		"bpmn:MultipleEventDefinition": function(parentGfx, event, attrs = {}, isThrowing) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_MULTIPLE", {
				xScaleFactor: 1.1,
				yScaleFactor: 1.1,
				containerWidth: attrs.width || event.width,
				containerHeight: attrs.height || event.height,
				position: {
					mx: .211,
					my: .36
				}
			}), {
				fill: isThrowing ? getStrokeColor(event, defaultStrokeColor, attrs.stroke) : getFillColor(event, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
		},
		"bpmn:ParallelMultipleEventDefinition": function(parentGfx, event, attrs = {}) {
			return drawPath(parentGfx, pathMap.getScaledPath("EVENT_PARALLEL_MULTIPLE", {
				xScaleFactor: 1.2,
				yScaleFactor: 1.2,
				containerWidth: attrs.width || event.width,
				containerHeight: attrs.height || event.height,
				position: {
					mx: .458,
					my: .194
				}
			}), {
				fill: getFillColor(event, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(event, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
		},
		"bpmn:TerminateEventDefinition": function(parentGfx, element, attrs = {}) {
			return drawCircle(parentGfx, element.width, element.height, 8, {
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 4
			});
		}
	};
	function renderEventIcon(element, parentGfx, attrs = {}, proxyElement) {
		var semantic = getBusinessObject(element), isThrowing = isThrowEvent(semantic);
		var nodeElement = proxyElement || element;
		if (semantic.get("eventDefinitions") && semantic.get("eventDefinitions").length > 1) {
			if (semantic.get("parallelMultiple")) return eventIconRenderers["bpmn:ParallelMultipleEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
			else return eventIconRenderers["bpmn:MultipleEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		}
		if (isTypedEvent$2(semantic, "bpmn:MessageEventDefinition")) return eventIconRenderers["bpmn:MessageEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:TimerEventDefinition")) return eventIconRenderers["bpmn:TimerEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:ConditionalEventDefinition")) return eventIconRenderers["bpmn:ConditionalEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:SignalEventDefinition")) return eventIconRenderers["bpmn:SignalEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:EscalationEventDefinition")) return eventIconRenderers["bpmn:EscalationEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:LinkEventDefinition")) return eventIconRenderers["bpmn:LinkEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:ErrorEventDefinition")) return eventIconRenderers["bpmn:ErrorEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:CancelEventDefinition")) return eventIconRenderers["bpmn:CancelEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:CompensateEventDefinition")) return eventIconRenderers["bpmn:CompensateEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		if (isTypedEvent$2(semantic, "bpmn:TerminateEventDefinition")) return eventIconRenderers["bpmn:TerminateEventDefinition"](parentGfx, nodeElement, attrs, isThrowing);
		return null;
	}
	var taskMarkerRenderers = {
		"ParticipantMultiplicityMarker": function(parentGfx, element, attrs = {}) {
			var width = getWidth(element, attrs), height = getHeight(element, attrs);
			drawMarker("participant-multiplicity", parentGfx, pathMap.getScaledPath("MARKER_PARALLEL", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: width,
				containerHeight: height,
				position: {
					mx: (width / 2 - 6) / width,
					my: (height - 15) / height
				}
			}), {
				strokeWidth: 2,
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			});
		},
		"SubProcessMarker": function(parentGfx, element, attrs = {}) {
			var markerRect = drawRect(parentGfx, 14, 14, 0, {
				strokeWidth: 1,
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			});
			translate(markerRect, element.width / 2 - 7.5, element.height - 20);
			drawMarker("sub-process", parentGfx, pathMap.getScaledPath("MARKER_SUB_PROCESS", {
				xScaleFactor: 1.5,
				yScaleFactor: 1.5,
				containerWidth: element.width,
				containerHeight: element.height,
				position: {
					mx: (element.width / 2 - 7.5) / element.width,
					my: (element.height - 20) / element.height
				}
			}), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			});
		},
		"ParallelMarker": function(parentGfx, element, attrs) {
			var width = getWidth(element, attrs), height = getHeight(element, attrs);
			drawMarker("parallel", parentGfx, pathMap.getScaledPath("MARKER_PARALLEL", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: width,
				containerHeight: height,
				position: {
					mx: (width / 2 + attrs.parallel) / width,
					my: (height - 20) / height
				}
			}), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			});
		},
		"SequentialMarker": function(parentGfx, element, attrs) {
			drawMarker("sequential", parentGfx, pathMap.getScaledPath("MARKER_SEQUENTIAL", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: element.width,
				containerHeight: element.height,
				position: {
					mx: (element.width / 2 + attrs.seq) / element.width,
					my: (element.height - 19) / element.height
				}
			}), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			});
		},
		"CompensationMarker": function(parentGfx, element, attrs) {
			drawMarker("compensation", parentGfx, pathMap.getScaledPath("MARKER_COMPENSATION", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: element.width,
				containerHeight: element.height,
				position: {
					mx: (element.width / 2 + attrs.compensation) / element.width,
					my: (element.height - 13) / element.height
				}
			}), {
				strokeWidth: 1,
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			});
		},
		"LoopMarker": function(parentGfx, element, attrs) {
			var width = getWidth(element, attrs), height = getHeight(element, attrs);
			drawMarker("loop", parentGfx, pathMap.getScaledPath("MARKER_LOOP", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: width,
				containerHeight: height,
				position: {
					mx: (width / 2 + attrs.loop) / width,
					my: (height - 7) / height
				}
			}), {
				strokeWidth: 1.5,
				fill: "none",
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeMiterlimit: .5
			});
		},
		"AdhocMarker": function(parentGfx, element, attrs) {
			var width = getWidth(element, attrs), height = getHeight(element, attrs);
			drawMarker("adhoc", parentGfx, pathMap.getScaledPath("MARKER_ADHOC", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: width,
				containerHeight: height,
				position: {
					mx: (width / 2 + attrs.adhoc) / width,
					my: (height - 15) / height
				}
			}), {
				strokeWidth: 1,
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			});
		}
	};
	function renderTaskMarker(type, parentGfx, element, attrs) {
		taskMarkerRenderers[type](parentGfx, element, attrs);
	}
	function renderTaskMarkers(parentGfx, element, taskMarkers = [], attrs = {}) {
		attrs = {
			fill: attrs.fill,
			stroke: attrs.stroke,
			width: getWidth(element, attrs),
			height: getHeight(element, attrs)
		};
		var semantic = getBusinessObject(element);
		var subprocess = taskMarkers.includes("SubProcessMarker");
		if (subprocess) attrs = {
			...attrs,
			seq: -21,
			parallel: -22,
			compensation: -25,
			loop: -18,
			adhoc: 10
		};
		else attrs = {
			...attrs,
			seq: -5,
			parallel: -6,
			compensation: -7,
			loop: 0,
			adhoc: -8
		};
		if (semantic.get("isForCompensation")) taskMarkers.push("CompensationMarker");
		if (is$1(semantic, "bpmn:AdHocSubProcess")) {
			taskMarkers.push("AdhocMarker");
			if (!subprocess) assign(attrs, { compensation: attrs.compensation - 18 });
		}
		var loopCharacteristics = semantic.get("loopCharacteristics"), isSequential = loopCharacteristics && loopCharacteristics.get("isSequential");
		if (loopCharacteristics) {
			assign(attrs, { compensation: attrs.compensation - 18 });
			if (taskMarkers.includes("AdhocMarker")) assign(attrs, {
				seq: -23,
				loop: -18,
				parallel: -24
			});
			if (isSequential === void 0) taskMarkers.push("LoopMarker");
			if (isSequential === false) taskMarkers.push("ParallelMarker");
			if (isSequential === true) taskMarkers.push("SequentialMarker");
		}
		if (taskMarkers.includes("CompensationMarker") && taskMarkers.length === 1) assign(attrs, { compensation: -8 });
		forEach(taskMarkers, function(marker) {
			renderTaskMarker(marker, parentGfx, element, attrs);
		});
	}
	function renderLabel(parentGfx, label, attrs = {}) {
		attrs = assign({ size: { width: 100 } }, attrs);
		var text = textRenderer.createText(label || "", attrs);
		classes$1(text).add("djs-label");
		append(parentGfx, text);
		return text;
	}
	function renderEmbeddedLabel(parentGfx, element, align, attrs = {}) {
		var semantic = getBusinessObject(element);
		var box = getBounds({
			x: element.x,
			y: element.y,
			width: element.width,
			height: element.height
		}, attrs);
		return renderLabel(parentGfx, semantic.name, {
			align,
			box,
			padding: 7,
			style: { fill: getLabelColor(element, defaultLabelColor, defaultStrokeColor, attrs.stroke) }
		});
	}
	function renderExternalLabel(parentGfx, element, attrs = {}) {
		var box = {
			width: element.width,
			height: element.height,
			x: element.width / 2 + element.x,
			y: element.height / 2 + element.y
		};
		return renderLabel(parentGfx, getLabel(element), {
			box,
			style: assign({}, textRenderer.getExternalStyle(), { fill: getLabelColor(element, defaultLabelColor, defaultStrokeColor, attrs.stroke) })
		});
	}
	function renderLaneLabel(parentGfx, text, element, attrs = {}) {
		var isHorizontalLane = isHorizontal(element);
		var textBox = renderLabel(parentGfx, text, {
			box: {
				height: 30,
				width: isHorizontalLane ? getHeight(element, attrs) : getWidth(element, attrs)
			},
			align: "center-middle",
			style: { fill: getLabelColor(element, defaultLabelColor, defaultStrokeColor, attrs.stroke) }
		});
		if (isHorizontalLane) {
			var top = -1 * getHeight(element, attrs);
			transform(textBox, 0, -top, 270);
		}
	}
	function renderActivity(parentGfx, element, attrs = {}) {
		var { width, height } = getBounds(element, attrs);
		return drawRect(parentGfx, width, height, TASK_BORDER_RADIUS, {
			...attrs,
			fill: getFillColor(element, defaultFillColor, attrs.fill),
			fillOpacity: DEFAULT_OPACITY,
			stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
		});
	}
	function renderAssociation(parentGfx, element, attrs = {}) {
		var semantic = getBusinessObject(element);
		var fill = getFillColor(element, defaultFillColor, attrs.fill), stroke = getStrokeColor(element, defaultStrokeColor, attrs.stroke);
		if (semantic.get("associationDirection") === "One" || semantic.get("associationDirection") === "Both") attrs.markerEnd = marker(parentGfx, "association-end", fill, stroke);
		if (semantic.get("associationDirection") === "Both") attrs.markerStart = marker(parentGfx, "association-start", fill, stroke);
		attrs = pickAttrs(attrs, ["markerStart", "markerEnd"]);
		return drawConnectionSegments(parentGfx, element.waypoints, {
			...attrs,
			stroke,
			strokeDasharray: "0, 5"
		});
	}
	function renderDataObject(parentGfx, element, attrs = {}) {
		var fill = getFillColor(element, defaultFillColor, attrs.fill), stroke = getStrokeColor(element, defaultStrokeColor, attrs.stroke);
		var dataObject = drawPath(parentGfx, pathMap.getScaledPath("DATA_OBJECT_PATH", {
			xScaleFactor: 1,
			yScaleFactor: 1,
			containerWidth: element.width,
			containerHeight: element.height,
			position: {
				mx: .474,
				my: .296
			}
		}), {
			fill,
			fillOpacity: DEFAULT_OPACITY,
			stroke
		});
		if (isCollection(getBusinessObject(element))) drawPath(parentGfx, pathMap.getScaledPath("DATA_OBJECT_COLLECTION_PATH", {
			xScaleFactor: 1,
			yScaleFactor: 1,
			containerWidth: element.width,
			containerHeight: element.height,
			position: {
				mx: .33,
				my: (element.height - 18) / element.height
			}
		}), {
			strokeWidth: 2,
			fill,
			stroke
		});
		return dataObject;
	}
	function renderEvent(parentGfx, element, attrs = {}) {
		return drawCircle(parentGfx, element.width, element.height, {
			fillOpacity: DEFAULT_OPACITY,
			...attrs,
			fill: getFillColor(element, defaultFillColor, attrs.fill),
			stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
		});
	}
	function renderGateway(parentGfx, element, attrs = {}) {
		return drawDiamond(parentGfx, element.width, element.height, {
			fill: getFillColor(element, defaultFillColor, attrs.fill),
			fillOpacity: DEFAULT_OPACITY,
			stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
		});
	}
	function renderLane(parentGfx, element, attrs = {}) {
		var lane = drawRect(parentGfx, getWidth(element, attrs), getHeight(element, attrs), 0, {
			fill: getFillColor(element, defaultFillColor, attrs.fill),
			fillOpacity: attrs.fillOpacity || DEFAULT_OPACITY,
			stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
			strokeWidth: 1.5
		});
		var semantic = getBusinessObject(element);
		if (is$1(semantic, "bpmn:Lane")) renderLaneLabel(parentGfx, semantic.get("name"), element, attrs);
		return lane;
	}
	function renderSubProcess(parentGfx, element, attrs = {}) {
		var activity = renderActivity(parentGfx, element, attrs);
		var expanded = isExpanded(element);
		if (isEventSubProcess$1(element)) {
			attr(activity, {
				strokeDasharray: "0, 5.5",
				strokeWidth: 2.5
			});
			if (!expanded) {
				var startEvents = (getBusinessObject(element).flowElements || []).filter((e) => is$1(e, "bpmn:StartEvent"));
				if (startEvents.length === 1) renderEventSubProcessIcon(startEvents[0], parentGfx, attrs, element);
			}
		}
		renderEmbeddedLabel(parentGfx, element, expanded ? "center-top" : "center-middle", attrs);
		if (expanded) renderTaskMarkers(parentGfx, element, void 0, attrs);
		else renderTaskMarkers(parentGfx, element, ["SubProcessMarker"], attrs);
		return activity;
	}
	function renderEventSubProcessIcon(startEvent, parentGfx, attrs, proxyElement) {
		var iconSize = 22;
		var proxyAttrs = {
			fill: getFillColor(proxyElement, defaultFillColor, attrs.fill),
			stroke: getStrokeColor(proxyElement, defaultStrokeColor, attrs.stroke),
			width: iconSize,
			height: iconSize
		};
		var interrupting = getBusinessObject(startEvent).isInterrupting;
		var strokeDasharray = interrupting ? 0 : 3;
		var strokeWidth = interrupting ? 1 : 1.2;
		var circleSize = 20;
		var shift = (iconSize - circleSize) / 2;
		var transform = "translate(" + shift + "," + shift + ")";
		drawCircle(parentGfx, circleSize, circleSize, {
			fill: proxyAttrs.fill,
			stroke: proxyAttrs.stroke,
			strokeWidth,
			strokeDasharray,
			transform
		});
		renderEventIcon(startEvent, parentGfx, proxyAttrs, proxyElement);
	}
	function renderTask(parentGfx, element, attrs = {}) {
		var activity = renderActivity(parentGfx, element, attrs);
		renderEmbeddedLabel(parentGfx, element, "center-middle", attrs);
		renderTaskMarkers(parentGfx, element, void 0, attrs);
		return activity;
	}
	var handlers = this.handlers = {
		"bpmn:AdHocSubProcess": function(parentGfx, element, attrs = {}) {
			if (isExpanded(element)) attrs = pickAttrs(attrs, [
				"fill",
				"stroke",
				"width",
				"height"
			]);
			else attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderSubProcess(parentGfx, element, attrs);
		},
		"bpmn:Association": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderAssociation(parentGfx, element, attrs);
		},
		"bpmn:BoundaryEvent": function(parentGfx, element, attrs = {}) {
			var { renderIcon = true } = attrs;
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var cancelActivity = getBusinessObject(element).get("cancelActivity");
			attrs = {
				strokeWidth: 1.5,
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				fillOpacity: FULL_OPACITY,
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			};
			if (!cancelActivity) attrs.strokeDasharray = "6";
			var event = renderEvent(parentGfx, element, attrs);
			drawCircle(parentGfx, element.width, element.height, INNER_OUTER_DIST, {
				...attrs,
				fill: "none"
			});
			if (renderIcon) renderEventIcon(element, parentGfx, attrs);
			return event;
		},
		"bpmn:BusinessRuleTask": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var task = renderTask(parentGfx, element, attrs);
			var businessPath = drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_BUSINESS_RULE_MAIN", { abspos: {
				x: 8,
				y: 8
			} }));
			attr(businessPath, {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			var businessHeaderPath = drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_BUSINESS_RULE_HEADER", { abspos: {
				x: 8,
				y: 8
			} }));
			attr(businessHeaderPath, {
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			return task;
		},
		"bpmn:CallActivity": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderSubProcess(parentGfx, element, {
				strokeWidth: 5,
				...attrs
			});
		},
		"bpmn:ComplexGateway": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var gateway = renderGateway(parentGfx, element, attrs);
			drawPath(parentGfx, pathMap.getScaledPath("GATEWAY_COMPLEX", {
				xScaleFactor: .5,
				yScaleFactor: .5,
				containerWidth: element.width,
				containerHeight: element.height,
				position: {
					mx: .46,
					my: .26
				}
			}), {
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			return gateway;
		},
		"bpmn:DataInput": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var arrowPathData = pathMap.getRawPath("DATA_ARROW");
			var dataObject = renderDataObject(parentGfx, element, attrs);
			drawPath(parentGfx, arrowPathData, {
				fill: "none",
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			return dataObject;
		},
		"bpmn:DataInputAssociation": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderAssociation(parentGfx, element, {
				...attrs,
				markerEnd: marker(parentGfx, "association-end", getFillColor(element, defaultFillColor, attrs.fill), getStrokeColor(element, defaultStrokeColor, attrs.stroke))
			});
		},
		"bpmn:DataObject": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderDataObject(parentGfx, element, attrs);
		},
		"bpmn:DataObjectReference": as("bpmn:DataObject"),
		"bpmn:DataOutput": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var arrowPathData = pathMap.getRawPath("DATA_ARROW");
			var dataObject = renderDataObject(parentGfx, element, attrs);
			drawPath(parentGfx, arrowPathData, {
				strokeWidth: 1,
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke)
			});
			return dataObject;
		},
		"bpmn:DataOutputAssociation": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderAssociation(parentGfx, element, {
				...attrs,
				markerEnd: marker(parentGfx, "association-end", getFillColor(element, defaultFillColor, attrs.fill), getStrokeColor(element, defaultStrokeColor, attrs.stroke))
			});
		},
		"bpmn:DataStoreReference": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return drawPath(parentGfx, pathMap.getScaledPath("DATA_STORE", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: element.width,
				containerHeight: element.height,
				position: {
					mx: 0,
					my: .133
				}
			}), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				fillOpacity: DEFAULT_OPACITY,
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 2
			});
		},
		"bpmn:EndEvent": function(parentGfx, element, attrs = {}) {
			var { renderIcon = true } = attrs;
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var event = renderEvent(parentGfx, element, {
				...attrs,
				strokeWidth: 4
			});
			if (renderIcon) renderEventIcon(element, parentGfx, attrs);
			return event;
		},
		"bpmn:EventBasedGateway": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var semantic = getBusinessObject(element);
			var diamond = renderGateway(parentGfx, element, attrs);
			drawCircle(parentGfx, element.width, element.height, element.height * .2, {
				fill: getFillColor(element, "none", attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			var type = semantic.get("eventGatewayType"), instantiate = !!semantic.get("instantiate");
			function drawEvent() {
				drawPath(parentGfx, pathMap.getScaledPath("GATEWAY_EVENT_BASED", {
					xScaleFactor: .18,
					yScaleFactor: .18,
					containerWidth: element.width,
					containerHeight: element.height,
					position: {
						mx: .36,
						my: .44
					}
				}), {
					fill: "none",
					stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
					strokeWidth: 2
				});
			}
			if (type === "Parallel") drawPath(parentGfx, pathMap.getScaledPath("GATEWAY_PARALLEL", {
				xScaleFactor: .4,
				yScaleFactor: .4,
				containerWidth: element.width,
				containerHeight: element.height,
				position: {
					mx: .474,
					my: .296
				}
			}), {
				fill: "none",
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			else if (type === "Exclusive") {
				if (!instantiate) drawCircle(parentGfx, element.width, element.height, element.height * .26, {
					fill: "none",
					stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
					strokeWidth: 1
				});
				drawEvent();
			}
			return diamond;
		},
		"bpmn:ExclusiveGateway": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var gateway = renderGateway(parentGfx, element, attrs);
			var pathData = pathMap.getScaledPath("GATEWAY_EXCLUSIVE", {
				xScaleFactor: .4,
				yScaleFactor: .4,
				containerWidth: element.width,
				containerHeight: element.height,
				position: {
					mx: .32,
					my: .3
				}
			});
			if (getDi(element).get("isMarkerVisible")) drawPath(parentGfx, pathData, {
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			return gateway;
		},
		"bpmn:Gateway": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderGateway(parentGfx, element, attrs);
		},
		"bpmn:Group": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, [
				"fill",
				"stroke",
				"width",
				"height"
			]);
			return drawRect(parentGfx, element.width, element.height, TASK_BORDER_RADIUS, {
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1.5,
				strokeDasharray: "10, 6, 0, 6",
				fill: "none",
				pointerEvents: "none",
				width: getWidth(element, attrs),
				height: getHeight(element, attrs)
			});
		},
		"bpmn:InclusiveGateway": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var gateway = renderGateway(parentGfx, element, attrs);
			drawCircle(parentGfx, element.width, element.height, element.height * .24, {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 2.5
			});
			return gateway;
		},
		"bpmn:IntermediateEvent": function(parentGfx, element, attrs = {}) {
			var { renderIcon = true } = attrs;
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var outer = renderEvent(parentGfx, element, {
				...attrs,
				strokeWidth: 1.5
			});
			drawCircle(parentGfx, element.width, element.height, INNER_OUTER_DIST, {
				fill: "none",
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1.5
			});
			if (renderIcon) renderEventIcon(element, parentGfx, attrs);
			return outer;
		},
		"bpmn:IntermediateCatchEvent": as("bpmn:IntermediateEvent"),
		"bpmn:IntermediateThrowEvent": as("bpmn:IntermediateEvent"),
		"bpmn:Lane": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, [
				"fill",
				"stroke",
				"width",
				"height"
			]);
			return renderLane(parentGfx, element, {
				...attrs,
				fillOpacity: LOW_OPACITY
			});
		},
		"bpmn:ManualTask": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var task = renderTask(parentGfx, element, attrs);
			drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_MANUAL", { abspos: {
				x: 17,
				y: 15
			} }), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: .5
			});
			return task;
		},
		"bpmn:MessageFlow": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var semantic = getBusinessObject(element), di = getDi(element);
			var fill = getFillColor(element, defaultFillColor, attrs.fill), stroke = getStrokeColor(element, defaultStrokeColor, attrs.stroke);
			var path = drawConnectionSegments(parentGfx, element.waypoints, {
				markerEnd: marker(parentGfx, "messageflow-end", fill, stroke),
				markerStart: marker(parentGfx, "messageflow-start", fill, stroke),
				stroke,
				strokeDasharray: "10, 11",
				strokeWidth: 1.5
			});
			if (semantic.get("messageRef")) {
				var midPoint = path.getPointAtLength(path.getTotalLength() / 2);
				var markerPathData = pathMap.getScaledPath("MESSAGE_FLOW_MARKER", { abspos: {
					x: midPoint.x,
					y: midPoint.y
				} });
				var messageAttrs = { strokeWidth: 1 };
				if (di.get("messageVisibleKind") === "initiating") {
					messageAttrs.fill = fill;
					messageAttrs.stroke = stroke;
				} else {
					messageAttrs.fill = stroke;
					messageAttrs.stroke = fill;
				}
				drawPath(parentGfx, markerPathData, messageAttrs);
				var name = semantic.get("messageRef").get("name") || "";
				var labelAttrs = {
					align: "center-top",
					fitBox: true,
					style: { fill: stroke }
				};
				var label = renderLabel(parentGfx, name, labelAttrs);
				var labelWidth = textRenderer.getDimensions(name, labelAttrs).width;
				var translateX = midPoint.x - labelWidth / 2, translateY = midPoint.y + MESSAGE_FLOW_MARKER_HEIGHT / 2 + ELEMENT_LABEL_DISTANCE;
				transform(label, translateX, translateY, 0);
			}
			return path;
		},
		"bpmn:ParallelGateway": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var diamond = renderGateway(parentGfx, element, attrs);
			drawPath(parentGfx, pathMap.getScaledPath("GATEWAY_PARALLEL", {
				xScaleFactor: .6,
				yScaleFactor: .6,
				containerWidth: element.width,
				containerHeight: element.height,
				position: {
					mx: .46,
					my: .2
				}
			}), {
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			return diamond;
		},
		"bpmn:Participant": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, [
				"fill",
				"stroke",
				"width",
				"height"
			]);
			var participant = renderLane(parentGfx, element, attrs);
			var expandedParticipant = isExpanded(element);
			var horizontalParticipant = isHorizontal(element);
			var semantic = getBusinessObject(element), name = semantic.get("name");
			if (expandedParticipant) {
				drawLine(parentGfx, horizontalParticipant ? [{
					x: 30,
					y: 0
				}, {
					x: 30,
					y: getHeight(element, attrs)
				}] : [{
					x: 0,
					y: 30
				}, {
					x: getWidth(element, attrs),
					y: 30
				}], {
					stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
					strokeWidth: PARTICIPANT_STROKE_WIDTH
				});
				renderLaneLabel(parentGfx, name, element, attrs);
			} else {
				var bounds = getBounds(element, attrs);
				if (!horizontalParticipant) {
					bounds.height = getWidth(element, attrs);
					bounds.width = getHeight(element, attrs);
				}
				var textBox = renderLabel(parentGfx, name, {
					box: bounds,
					align: "center-middle",
					style: { fill: getLabelColor(element, defaultLabelColor, defaultStrokeColor, attrs.stroke) }
				});
				if (!horizontalParticipant) {
					var top = -1 * getHeight(element, attrs);
					transform(textBox, 0, -top, 270);
				}
			}
			if (semantic.get("participantMultiplicity")) renderTaskMarker("ParticipantMultiplicityMarker", parentGfx, element, attrs);
			return participant;
		},
		"bpmn:ReceiveTask": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var semantic = getBusinessObject(element);
			var task = renderTask(parentGfx, element, attrs);
			var pathData;
			if (semantic.get("instantiate")) {
				drawCircle(parentGfx, 28, 28, 4.4, {
					fill: getFillColor(element, defaultFillColor, attrs.fill),
					stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
					strokeWidth: 1
				});
				pathData = pathMap.getScaledPath("TASK_TYPE_INSTANTIATING_SEND", { abspos: {
					x: 7.77,
					y: 9.52
				} });
			} else pathData = pathMap.getScaledPath("TASK_TYPE_SEND", {
				xScaleFactor: .9,
				yScaleFactor: .9,
				containerWidth: 21,
				containerHeight: 14,
				position: {
					mx: .3,
					my: .4
				}
			});
			drawPath(parentGfx, pathData, {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			return task;
		},
		"bpmn:ScriptTask": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var task = renderTask(parentGfx, element, attrs);
			drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_SCRIPT", { abspos: {
				x: 15,
				y: 20
			} }), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			return task;
		},
		"bpmn:SendTask": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var task = renderTask(parentGfx, element, attrs);
			drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_SEND", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: 21,
				containerHeight: 14,
				position: {
					mx: .285,
					my: .357
				}
			}), {
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getFillColor(element, defaultFillColor, attrs.fill),
				strokeWidth: 1
			});
			return task;
		},
		"bpmn:SequenceFlow": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var fill = getFillColor(element, defaultFillColor, attrs.fill), stroke = getStrokeColor(element, defaultStrokeColor, attrs.stroke);
			var connection = drawConnectionSegments(parentGfx, element.waypoints, {
				markerEnd: marker(parentGfx, "sequenceflow-end", fill, stroke),
				stroke
			});
			var semantic = getBusinessObject(element);
			var { source } = element;
			if (source) {
				var sourceSemantic = getBusinessObject(source);
				if (semantic.get("conditionExpression") && is$1(sourceSemantic, "bpmn:Activity")) attr(connection, { markerStart: marker(parentGfx, "conditional-flow-marker", fill, stroke) });
				if (sourceSemantic.get("default") && (is$1(sourceSemantic, "bpmn:Gateway") || is$1(sourceSemantic, "bpmn:Activity")) && sourceSemantic.get("default") === semantic) attr(connection, { markerStart: marker(parentGfx, "conditional-default-flow-marker", fill, stroke) });
			}
			return connection;
		},
		"bpmn:ServiceTask": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var task = renderTask(parentGfx, element, attrs);
			drawCircle(parentGfx, 10, 10, {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: "none",
				transform: "translate(6, 6)"
			});
			drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_SERVICE", { abspos: {
				x: 12,
				y: 18
			} }), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			drawCircle(parentGfx, 10, 10, {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: "none",
				transform: "translate(11, 10)"
			});
			drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_SERVICE", { abspos: {
				x: 17,
				y: 22
			} }), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1
			});
			return task;
		},
		"bpmn:StartEvent": function(parentGfx, element, attrs = {}) {
			var { renderIcon = true } = attrs;
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			if (!getBusinessObject(element).get("isInterrupting")) attrs = {
				...attrs,
				strokeDasharray: "6"
			};
			var event = renderEvent(parentGfx, element, attrs);
			if (renderIcon) renderEventIcon(element, parentGfx, attrs);
			return event;
		},
		"bpmn:SubProcess": function(parentGfx, element, attrs = {}) {
			if (isExpanded(element)) attrs = pickAttrs(attrs, [
				"fill",
				"stroke",
				"width",
				"height"
			]);
			else attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderSubProcess(parentGfx, element, attrs);
		},
		"bpmn:Task": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			return renderTask(parentGfx, element, attrs);
		},
		"bpmn:TextAnnotation": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var { width, height } = getBounds(element, attrs);
			var textElement = drawRect(parentGfx, width, height, 0, 0, {
				fill: "none",
				stroke: "none"
			});
			drawPath(parentGfx, pathMap.getScaledPath("TEXT_ANNOTATION", {
				xScaleFactor: 1,
				yScaleFactor: 1,
				containerWidth: width,
				containerHeight: height,
				position: {
					mx: 0,
					my: 0
				}
			}), { stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke) });
			renderLabel(parentGfx, getBusinessObject(element).get("text") || "", {
				align: "left-top",
				box: getBounds(element, attrs),
				padding: 7,
				style: { fill: getLabelColor(element, defaultLabelColor, defaultStrokeColor, attrs.stroke) }
			});
			return textElement;
		},
		"bpmn:Transaction": function(parentGfx, element, attrs = {}) {
			if (isExpanded(element)) attrs = pickAttrs(attrs, [
				"fill",
				"stroke",
				"width",
				"height"
			]);
			else attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var outer = renderSubProcess(parentGfx, element, {
				strokeWidth: 1.5,
				...attrs
			});
			var innerAttrs = styles.style(["no-fill", "no-events"], {
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: 1.5
			});
			if (!isExpanded(element)) attrs = {};
			drawRect(parentGfx, getWidth(element, attrs), getHeight(element, attrs), TASK_BORDER_RADIUS - INNER_OUTER_DIST, INNER_OUTER_DIST, innerAttrs);
			return outer;
		},
		"bpmn:UserTask": function(parentGfx, element, attrs = {}) {
			attrs = pickAttrs(attrs, ["fill", "stroke"]);
			var task = renderTask(parentGfx, element, attrs);
			var x = 15;
			var y = 12;
			drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_USER_1", { abspos: {
				x,
				y
			} }), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: .5
			});
			drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_USER_2", { abspos: {
				x,
				y
			} }), {
				fill: getFillColor(element, defaultFillColor, attrs.fill),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: .5
			});
			drawPath(parentGfx, pathMap.getScaledPath("TASK_TYPE_USER_3", { abspos: {
				x,
				y
			} }), {
				fill: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				stroke: getStrokeColor(element, defaultStrokeColor, attrs.stroke),
				strokeWidth: .5
			});
			return task;
		},
		"label": function(parentGfx, element, attrs = {}) {
			return renderExternalLabel(parentGfx, element, attrs);
		}
	};
	this._drawPath = drawPath;
	this._renderer = renderer;
}
e(BpmnRenderer, BaseRenderer);
BpmnRenderer.$inject = [
	"config.bpmnRenderer",
	"eventBus",
	"styles",
	"pathMap",
	"canvas",
	"textRenderer"
];
BpmnRenderer.prototype.canRender = function(element) {
	return is$1(element, "bpmn:BaseElement");
};
BpmnRenderer.prototype.drawShape = function(parentGfx, shape, attrs = {}) {
	var { type } = shape;
	return this._renderer(type)(parentGfx, shape, attrs);
};
BpmnRenderer.prototype.drawConnection = function(parentGfx, connection, attrs = {}) {
	var { type } = connection;
	return this._renderer(type)(parentGfx, connection, attrs);
};
BpmnRenderer.prototype.getShapePath = function(shape) {
	if (isLabel$3(shape)) return getRoundRectPath(shape, EXTERNAL_LABEL_BORDER_RADIUS);
	if (is$1(shape, "bpmn:Event")) return getCirclePath(shape);
	if (is$1(shape, "bpmn:Activity")) return getRoundRectPath(shape, TASK_BORDER_RADIUS);
	if (is$1(shape, "bpmn:Gateway")) return getDiamondPath(shape);
	return getRectPath(shape);
};
function pickAttrs(attrs, keys = []) {
	return keys.reduce((pickedAttrs, key) => {
		if (attrs[key]) pickedAttrs[key] = attrs[key];
		return pickedAttrs;
	}, {});
}
// ../../node_modules/bpmn-js/lib/draw/TextRenderer.js
init_dist();
var DEFAULT_FONT_SIZE = 12;
var LINE_HEIGHT_RATIO = 1.2;
var MIN_TEXT_ANNOTATION_HEIGHT = 40;
function TextRenderer(config) {
	var defaultStyle = assign({
		fontFamily: "Arial, sans-serif",
		fontSize: DEFAULT_FONT_SIZE,
		fontWeight: "normal",
		lineHeight: LINE_HEIGHT_RATIO
	}, config && config.defaultStyle || {});
	var fontSize = parseInt(defaultStyle.fontSize, 10) - 1;
	var externalStyle = assign({}, defaultStyle, { fontSize }, config && config.externalStyle || {});
	var textUtil = new Text({ style: defaultStyle });
	this.getExternalLabelBounds = function(bounds, text) {
		var dimensions = getTextboxDimensions(text, {
			width: Math.max(bounds.width, DEFAULT_LABEL_SIZE.width),
			height: 30
		}, { style: externalStyle });
		return {
			x: Math.round(bounds.x + bounds.width / 2 - dimensions.width / 2),
			y: bounds.y,
			width: Math.ceil(dimensions.width),
			height: Math.ceil(dimensions.height)
		};
	};
	this.getTextAnnotationBounds = function(bounds, text) {
		var dimensions = getTextboxDimensions(text, bounds, {
			style: defaultStyle,
			align: "left-top",
			padding: 7
		});
		return {
			x: bounds.x,
			y: bounds.y,
			width: bounds.width,
			height: Math.max(MIN_TEXT_ANNOTATION_HEIGHT, Math.round(dimensions.height))
		};
	};
	this.getDimensions = function(text, options) {
		return textUtil.getDimensions(text, options || {});
	};
	function getTextboxDimensions(text, box, layoutOptions) {
		return textUtil.getDimensions(text, assign({ box }, layoutOptions));
	}
	this.createText = function(text, options) {
		return textUtil.createText(text, options || {});
	};
	this.getDefaultStyle = function() {
		return defaultStyle;
	};
	this.getExternalStyle = function() {
		return externalStyle;
	};
}
TextRenderer.$inject = ["config.textRenderer"];
// ../../node_modules/bpmn-js/lib/draw/PathMap.js
function PathMap() {
	this.pathMap = {
		"EVENT_MESSAGE": {
			d: "m {mx},{my} l 0,{e.y1} l {e.x1},0 l 0,-{e.y1} z l {e.x0},{e.y0} l {e.x0},-{e.y0}",
			height: 36,
			width: 36,
			heightElements: [6, 14],
			widthElements: [10.5, 21]
		},
		"EVENT_SIGNAL": {
			d: "M {mx},{my} l {e.x0},{e.y0} l -{e.x1},0 Z",
			height: 36,
			width: 36,
			heightElements: [18],
			widthElements: [10, 20]
		},
		"EVENT_ESCALATION": {
			d: "M {mx},{my} l {e.x0},{e.y0} l -{e.x0},-{e.y1} l -{e.x0},{e.y1} Z",
			height: 36,
			width: 36,
			heightElements: [20, 7],
			widthElements: [8]
		},
		"EVENT_CONDITIONAL": {
			d: "M {e.x0},{e.y0} l {e.x1},0 l 0,{e.y2} l -{e.x1},0 Z M {e.x2},{e.y3} l {e.x0},0 M {e.x2},{e.y4} l {e.x0},0 M {e.x2},{e.y5} l {e.x0},0 M {e.x2},{e.y6} l {e.x0},0 M {e.x2},{e.y7} l {e.x0},0 M {e.x2},{e.y8} l {e.x0},0 ",
			height: 36,
			width: 36,
			heightElements: [
				8.5,
				14.5,
				18,
				11.5,
				14.5,
				17.5,
				20.5,
				23.5,
				26.5
			],
			widthElements: [
				10.5,
				14.5,
				12.5
			]
		},
		"EVENT_LINK": {
			d: "m {mx},{my} 0,{e.y0} -{e.x1},0 0,{e.y1} {e.x1},0 0,{e.y0} {e.x0},-{e.y2} -{e.x0},-{e.y2} z",
			height: 36,
			width: 36,
			heightElements: [
				4.4375,
				6.75,
				7.8125
			],
			widthElements: [9.84375, 13.5]
		},
		"EVENT_ERROR": {
			d: "m {mx},{my} {e.x0},-{e.y0} {e.x1},-{e.y1} {e.x2},{e.y2} {e.x3},-{e.y3} -{e.x4},{e.y4} -{e.x5},-{e.y5} z",
			height: 36,
			width: 36,
			heightElements: [
				.023,
				8.737,
				8.151,
				16.564,
				10.591,
				8.714
			],
			widthElements: [
				.085,
				6.672,
				6.97,
				4.273,
				5.337,
				6.636
			]
		},
		"EVENT_CANCEL_45": {
			d: "m {mx},{my} -{e.x1},0 0,{e.x0} {e.x1},0 0,{e.y1} {e.x0},0 0,-{e.y1} {e.x1},0 0,-{e.y0} -{e.x1},0 0,-{e.y1} -{e.x0},0 z",
			height: 36,
			width: 36,
			heightElements: [4.75, 8.5],
			widthElements: [4.75, 8.5]
		},
		"EVENT_COMPENSATION": {
			d: "m {mx},{my} {e.x0},-{e.y0} 0,{e.y1} z m {e.x1},-{e.y2} {e.x2},-{e.y3} 0,{e.y1} -{e.x2},-{e.y3} z",
			height: 36,
			width: 36,
			heightElements: [
				6.5,
				13,
				.4,
				6.1
			],
			widthElements: [
				9,
				9.3,
				8.7
			]
		},
		"EVENT_TIMER_WH": {
			d: "M {mx},{my} l {e.x0},-{e.y0} m -{e.x0},{e.y0} l {e.x1},{e.y1} ",
			height: 36,
			width: 36,
			heightElements: [10, 2],
			widthElements: [3, 7]
		},
		"EVENT_TIMER_LINE": {
			d: "M {mx},{my} m {e.x0},{e.y0} l -{e.x1},{e.y1} ",
			height: 36,
			width: 36,
			heightElements: [10, 3],
			widthElements: [0, 0]
		},
		"EVENT_MULTIPLE": {
			d: "m {mx},{my} {e.x1},-{e.y0} {e.x1},{e.y0} -{e.x0},{e.y1} -{e.x2},0 z",
			height: 36,
			width: 36,
			heightElements: [6.28099, 12.56199],
			widthElements: [
				3.1405,
				9.42149,
				12.56198
			]
		},
		"EVENT_PARALLEL_MULTIPLE": {
			d: "m {mx},{my} {e.x0},0 0,{e.y1} {e.x1},0 0,{e.y0} -{e.x1},0 0,{e.y1} -{e.x0},0 0,-{e.y1} -{e.x1},0 0,-{e.y0} {e.x1},0 z",
			height: 36,
			width: 36,
			heightElements: [2.56228, 7.68683],
			widthElements: [2.56228, 7.68683]
		},
		"GATEWAY_EXCLUSIVE": {
			d: "m {mx},{my} {e.x0},{e.y0} {e.x1},{e.y0} {e.x2},0 {e.x4},{e.y2} {e.x4},{e.y1} {e.x2},0 {e.x1},{e.y3} {e.x0},{e.y3} {e.x3},0 {e.x5},{e.y1} {e.x5},{e.y2} {e.x3},0 z",
			height: 17.5,
			width: 17.5,
			heightElements: [
				8.5,
				6.5312,
				-6.5312,
				-8.5
			],
			widthElements: [
				6.5,
				-6.5,
				3,
				-3,
				5,
				-5
			]
		},
		"GATEWAY_PARALLEL": {
			d: "m {mx},{my} 0,{e.y1} -{e.x1},0 0,{e.y0} {e.x1},0 0,{e.y1} {e.x0},0 0,-{e.y1} {e.x1},0 0,-{e.y0} -{e.x1},0 0,-{e.y1} -{e.x0},0 z",
			height: 30,
			width: 30,
			heightElements: [5, 12.5],
			widthElements: [5, 12.5]
		},
		"GATEWAY_EVENT_BASED": {
			d: "m {mx},{my} {e.x0},{e.y0} {e.x0},{e.y1} {e.x1},{e.y2} {e.x2},0 z",
			height: 11,
			width: 11,
			heightElements: [
				-6,
				6,
				12,
				-12
			],
			widthElements: [
				9,
				-3,
				-12
			]
		},
		"GATEWAY_COMPLEX": {
			d: "m {mx},{my} 0,{e.y0} -{e.x0},-{e.y1} -{e.x1},{e.y2} {e.x0},{e.y1} -{e.x2},0 0,{e.y3} {e.x2},0  -{e.x0},{e.y1} l {e.x1},{e.y2} {e.x0},-{e.y1} 0,{e.y0} {e.x3},0 0,-{e.y0} {e.x0},{e.y1} {e.x1},-{e.y2} -{e.x0},-{e.y1} {e.x2},0 0,-{e.y3} -{e.x2},0 {e.x0},-{e.y1} -{e.x1},-{e.y2} -{e.x0},{e.y1} 0,-{e.y0} -{e.x3},0 z",
			height: 17.125,
			width: 17.125,
			heightElements: [
				4.875,
				3.4375,
				2.125,
				3
			],
			widthElements: [
				3.4375,
				2.125,
				4.875,
				3
			]
		},
		"DATA_OBJECT_PATH": {
			d: "m 0,0 {e.x1},0 {e.x0},{e.y0} 0,{e.y1} -{e.x2},0 0,-{e.y2} {e.x1},0 0,{e.y0} {e.x0},0",
			height: 61,
			width: 51,
			heightElements: [
				10,
				50,
				60
			],
			widthElements: [
				10,
				40,
				50,
				60
			]
		},
		"DATA_OBJECT_COLLECTION_PATH": {
			d: "m{mx},{my} m 3,2 l 0,10 m 3,-10 l 0,10 m 3,-10 l 0,10",
			height: 10,
			width: 10,
			heightElements: [],
			widthElements: []
		},
		"DATA_ARROW": {
			d: "m 5,9 9,0 0,-3 5,5 -5,5 0,-3 -9,0 z",
			height: 61,
			width: 51,
			heightElements: [],
			widthElements: []
		},
		"DATA_STORE": {
			d: "m  {mx},{my} l  0,{e.y2} c  {e.x0},{e.y1} {e.x1},{e.y1}  {e.x2},0 l  0,-{e.y2} c -{e.x0},-{e.y1} -{e.x1},-{e.y1} -{e.x2},0c  {e.x0},{e.y1} {e.x1},{e.y1}  {e.x2},0 m  -{e.x2},{e.y0}c  {e.x0},{e.y1} {e.x1},{e.y1} {e.x2},0m  -{e.x2},{e.y0}c  {e.x0},{e.y1} {e.x1},{e.y1}  {e.x2},0",
			height: 61,
			width: 61,
			heightElements: [
				7,
				10,
				45
			],
			widthElements: [
				2,
				58,
				60
			]
		},
		"TEXT_ANNOTATION": {
			d: "m {mx}, {my} m 10,0 l -10,0 l 0,{e.y0} l 10,0",
			height: 30,
			width: 10,
			heightElements: [30],
			widthElements: [10]
		},
		"MARKER_SUB_PROCESS": {
			d: "m{mx},{my} m 7,2 l 0,10 m -5,-5 l 10,0",
			height: 10,
			width: 10,
			heightElements: [],
			widthElements: []
		},
		"MARKER_PARALLEL": {
			d: "m{mx},{my} m 3,2 l 0,10 m 3,-10 l 0,10 m 3,-10 l 0,10",
			height: 10,
			width: 10,
			heightElements: [],
			widthElements: []
		},
		"MARKER_SEQUENTIAL": {
			d: "m{mx},{my} m 0,3 l 10,0 m -10,3 l 10,0 m -10,3 l 10,0",
			height: 10,
			width: 10,
			heightElements: [],
			widthElements: []
		},
		"MARKER_COMPENSATION": {
			d: "m {mx},{my} 7,-5 0,10 z m 7.1,-0.3 6.9,-4.7 0,10 -6.9,-4.7 z",
			height: 10,
			width: 21,
			heightElements: [],
			widthElements: []
		},
		"MARKER_LOOP": {
			d: "m {mx},{my} c 3.526979,0 6.386161,-2.829858 6.386161,-6.320661 0,-3.490806 -2.859182,-6.320661 -6.386161,-6.320661 -3.526978,0 -6.38616,2.829855 -6.38616,6.320661 0,1.745402 0.714797,3.325567 1.870463,4.469381 0.577834,0.571908 1.265885,1.034728 2.029916,1.35457 l -0.718163,-3.909793 m 0.718163,3.909793 -3.885211,0.802902",
			height: 13.9,
			width: 13.7,
			heightElements: [],
			widthElements: []
		},
		"MARKER_ADHOC": {
			d: "m {mx},{my} m 0.84461,2.64411 c 1.05533,-1.23780996 2.64337,-2.07882 4.29653,-1.97997996 2.05163,0.0805 3.85579,1.15803 5.76082,1.79107 1.06385,0.34139996 2.24454,0.1438 3.18759,-0.43767 0.61743,-0.33642 1.2775,-0.64078 1.7542,-1.17511 0,0.56023 0,1.12046 0,1.6807 -0.98706,0.96237996 -2.29792,1.62393996 -3.6918,1.66181996 -1.24459,0.0927 -2.46671,-0.2491 -3.59505,-0.74812 -1.35789,-0.55965 -2.75133,-1.33436996 -4.27027,-1.18121996 -1.37741,0.14601 -2.41842,1.13685996 -3.44288,1.96782996 z",
			height: 4,
			width: 15,
			heightElements: [],
			widthElements: []
		},
		"TASK_TYPE_SEND": {
			d: "m {mx},{my} l 0,{e.y1} l {e.x1},0 l 0,-{e.y1} z l {e.x0},{e.y0} l {e.x0},-{e.y0}",
			height: 14,
			width: 21,
			heightElements: [6, 14],
			widthElements: [10.5, 21]
		},
		"TASK_TYPE_SCRIPT": {
			d: "m {mx},{my} c 9.966553,-6.27276 -8.000926,-7.91932 2.968968,-14.938 l -8.802728,0 c -10.969894,7.01868 6.997585,8.66524 -2.968967,14.938 z m -7,-12 l 5,0 m -4.5,3 l 4.5,0 m -3,3 l 5,0m -4,3 l 5,0",
			height: 15,
			width: 12.6,
			heightElements: [6, 14],
			widthElements: [10.5, 21]
		},
		"TASK_TYPE_USER_1": { d: "m {mx},{my} c 0.909,-0.845 1.594,-2.049 1.594,-3.385 0,-2.554 -1.805,-4.62199999 -4.357,-4.62199999 -2.55199998,0 -4.28799998,2.06799999 -4.28799998,4.62199999 0,1.348 0.974,2.562 1.89599998,3.405 -0.52899998,0.187 -5.669,2.097 -5.794,4.7560005 v 6.718 h 17 v -6.718 c 0,-2.2980005 -5.5279996,-4.5950005 -6.0509996,-4.7760005 zm -8,6 l 0,5.5 m 11,0 l 0,-5" },
		"TASK_TYPE_USER_2": { d: "m {mx},{my} m 2.162,1.009 c 0,2.4470005 -2.158,4.4310005 -4.821,4.4310005 -2.66499998,0 -4.822,-1.981 -4.822,-4.4310005 " },
		"TASK_TYPE_USER_3": { d: "m {mx},{my} m -6.9,-3.80 c 0,0 2.25099998,-2.358 4.27399998,-1.177 2.024,1.181 4.221,1.537 4.124,0.965 -0.098,-0.57 -0.117,-3.79099999 -4.191,-4.13599999 -3.57499998,0.001 -4.20799998,3.36699999 -4.20699998,4.34799999 z" },
		"TASK_TYPE_MANUAL": { d: "m {mx},{my} c 0.234,-0.01 5.604,0.008 8.029,0.004 0.808,0 1.271,-0.172 1.417,-0.752 0.227,-0.898 -0.334,-1.314 -1.338,-1.316 -2.467,-0.01 -7.886,-0.004 -8.108,-0.004 -0.014,-0.079 0.016,-0.533 0,-0.61 0.195,-0.042 8.507,0.006 9.616,0.002 0.877,-0.007 1.35,-0.438 1.353,-1.208 0.003,-0.768 -0.479,-1.09 -1.35,-1.091 -2.968,-0.002 -9.619,-0.013 -9.619,-0.013 v -0.591 c 0,0 5.052,-0.016 7.225,-0.016 0.888,-0.002 1.354,-0.416 1.351,-1.193 -0.006,-0.761 -0.492,-1.196 -1.361,-1.196 -3.473,-0.005 -10.86,-0.003 -11.0829995,-0.003 -0.022,-0.047 -0.045,-0.094 -0.069,-0.139 0.3939995,-0.319 2.0409995,-1.626 2.4149995,-2.017 0.469,-0.4870005 0.519,-1.1650005 0.162,-1.6040005 -0.414,-0.511 -0.973,-0.5 -1.48,-0.236 -1.4609995,0.764 -6.5999995,3.6430005 -7.7329995,4.2710005 -0.9,0.499 -1.516,1.253 -1.882,2.19 -0.37000002,0.95 -0.17,2.01 -0.166,2.979 0.004,0.718 -0.27300002,1.345 -0.055,2.063 0.629,2.087 2.425,3.312 4.859,3.318 4.6179995,0.014 9.2379995,-0.139 13.8569995,-0.158 0.755,-0.004 1.171,-0.301 1.182,-1.033 0.012,-0.754 -0.423,-0.969 -1.183,-0.973 -1.778,-0.01 -5.824,-0.004 -6.04,-0.004 10e-4,-0.084 0.003,-0.586 10e-4,-0.67 z" },
		"TASK_TYPE_INSTANTIATING_SEND": { d: "m {mx},{my} l 0,8.4 l 12.6,0 l 0,-8.4 z l 6.3,3.6 l 6.3,-3.6" },
		"TASK_TYPE_SERVICE": { d: "m {mx},{my} v -1.71335 c 0.352326,-0.0705 0.703932,-0.17838 1.047628,-0.32133 0.344416,-0.14465 0.665822,-0.32133 0.966377,-0.52145 l 1.19431,1.18005 1.567487,-1.57688 -1.195028,-1.18014 c 0.403376,-0.61394 0.683079,-1.29908 0.825447,-2.01824 l 1.622133,-0.01 v -2.2196 l -1.636514,0.01 c -0.07333,-0.35153 -0.178319,-0.70024 -0.323564,-1.04372 -0.145244,-0.34406 -0.321407,-0.6644 -0.522735,-0.96217 l 1.131035,-1.13631 -1.583305,-1.56293 -1.129598,1.13589 c -0.614052,-0.40108 -1.302883,-0.68093 -2.022633,-0.82247 l 0.0093,-1.61852 h -2.241173 l 0.0042,1.63124 c -0.353763,0.0736 -0.705369,0.17977 -1.049785,0.32371 -0.344415,0.14437 -0.665102,0.32092 -0.9635006,0.52046 l -1.1698628,-1.15823 -1.5667691,1.5792 1.1684265,1.15669 c -0.4026573,0.61283 -0.68308,1.29797 -0.8247287,2.01713 l -1.6588041,0.003 v 2.22174 l 1.6724648,-0.006 c 0.073327,0.35077 0.1797598,0.70243 0.3242851,1.04472 0.1452428,0.34448 0.3214064,0.6644 0.5227339,0.96066 l -1.1993431,1.19723 1.5840256,1.56011 1.1964668,-1.19348 c 0.6140517,0.40346 1.3028827,0.68232 2.0233517,0.82331 l 7.19e-4,1.69892 h 2.226848 z m 0.221462,-3.9957 c -1.788948,0.7502 -3.8576,-0.0928 -4.6097055,-1.87438 -0.7521065,-1.78321 0.090598,-3.84627 1.8802645,-4.59604 1.78823,-0.74936 3.856881,0.0929 4.608987,1.87437 0.752106,1.78165 -0.0906,3.84612 -1.879546,4.59605 z" },
		"TASK_TYPE_SERVICE_FILL": { d: "m {mx},{my} c -1.788948,0.7502 -3.8576,-0.0928 -4.6097055,-1.87438 -0.7521065,-1.78321 0.090598,-3.84627 1.8802645,-4.59604 1.78823,-0.74936 3.856881,0.0929 4.608987,1.87437 0.752106,1.78165 -0.0906,3.84612 -1.879546,4.59605 z" },
		"TASK_TYPE_BUSINESS_RULE_HEADER": { d: "m {mx},{my} 0,4 20,0 0,-4 z" },
		"TASK_TYPE_BUSINESS_RULE_MAIN": { d: "m {mx},{my} 0,12 20,0 0,-12 zm 0,8 l 20,0 m -13,-4 l 0,8" },
		"MESSAGE_FLOW_MARKER": { d: "m {mx},{my} m -10.5 ,-7 l 0,14 l 21,0 l 0,-14 z l 10.5,6 l 10.5,-6" }
	};
	this.getRawPath = function getRawPath(pathId) {
		return this.pathMap[pathId].d;
	};
	this.getScaledPath = function getScaledPath(pathId, param) {
		var rawPath = this.pathMap[pathId];
		var mx, my;
		if (param.abspos) {
			mx = param.abspos.x;
			my = param.abspos.y;
		} else {
			mx = param.containerWidth * param.position.mx;
			my = param.containerHeight * param.position.my;
		}
		var coordinates = {};
		if (param.position) {
			var heightRatio = param.containerHeight / rawPath.height * param.yScaleFactor;
			var widthRatio = param.containerWidth / rawPath.width * param.xScaleFactor;
			for (var heightIndex = 0; heightIndex < rawPath.heightElements.length; heightIndex++) coordinates["y" + heightIndex] = rawPath.heightElements[heightIndex] * heightRatio;
			for (var widthIndex = 0; widthIndex < rawPath.widthElements.length; widthIndex++) coordinates["x" + widthIndex] = rawPath.widthElements[widthIndex] * widthRatio;
		}
		return format(rawPath.d, {
			mx,
			my,
			e: coordinates
		});
	};
}
var tokenRegex = /\{([^{}]+)\}/g;
var objNotationRegex = /(?:(?:^|\.)(.+?)(?=\[|\.|$|\()|\[('|")(.+?)\2\])(\(\))?/g;
function replacer(all, key, obj) {
	var res = obj;
	key.replace(objNotationRegex, function(all, name, quote, quotedName, isFunc) {
		name = name || quotedName;
		if (res) {
			if (name in res) res = res[name];
			typeof res == "function" && isFunc && (res = res());
		}
	});
	res = (res == null || res == obj ? all : res) + "";
	return res;
}
function format(str, obj) {
	return String(str).replace(tokenRegex, function(all, key) {
		return replacer(all, key, obj);
	});
}
// ../../node_modules/bpmn-js/lib/draw/index.js
var draw_default = {
	__init__: ["bpmnRenderer"],
	bpmnRenderer: ["type", BpmnRenderer],
	textRenderer: ["type", TextRenderer],
	pathMap: ["type", PathMap]
};
// ../../node_modules/bpmn-js/lib/import/BpmnImporter.js
init_dist();
function elementData(semantic, di, attrs) {
	return assign({
		id: semantic.id,
		type: semantic.$type,
		businessObject: semantic,
		di
	}, attrs);
}
function getWaypoints(di, source, target) {
	var waypoints = di.waypoint;
	if (!waypoints || waypoints.length < 2) return [getMid(source), getMid(target)];
	return waypoints.map(function(p) {
		return {
			x: p.x,
			y: p.y
		};
	});
}
function notYetDrawn(semantic, refSemantic, property) {
	return new Error(`element ${elementToString(refSemantic)} referenced by ${elementToString(semantic)}#${property} not yet drawn`);
}
function BpmnImporter(eventBus, canvas, elementFactory, elementRegistry, textRenderer) {
	this._eventBus = eventBus;
	this._canvas = canvas;
	this._elementFactory = elementFactory;
	this._elementRegistry = elementRegistry;
	this._textRenderer = textRenderer;
}
BpmnImporter.$inject = [
	"eventBus",
	"canvas",
	"elementFactory",
	"elementRegistry",
	"textRenderer"
];
BpmnImporter.prototype.add = function(semantic, di, parentElement) {
	var element, hidden;
	var parentIndex;
	if (is$1(di, "bpmndi:BPMNPlane")) {
		var attrs = is$1(semantic, "bpmn:SubProcess") ? { id: semantic.id + "_plane" } : {};
		element = this._elementFactory.createRoot(elementData(semantic, di, attrs));
		this._canvas.addRootElement(element);
	} else if (is$1(di, "bpmndi:BPMNShape")) {
		var collapsed = !isExpanded(semantic, di), isFrame = isFrameElement(semantic);
		hidden = parentElement && (parentElement.hidden || parentElement.collapsed);
		var bounds = di.bounds;
		element = this._elementFactory.createShape(elementData(semantic, di, {
			collapsed,
			hidden,
			x: Math.round(bounds.x),
			y: Math.round(bounds.y),
			width: Math.round(bounds.width),
			height: Math.round(bounds.height),
			isFrame
		}));
		if (is$1(semantic, "bpmn:BoundaryEvent")) this._attachBoundary(semantic, element);
		if (is$1(semantic, "bpmn:Lane")) parentIndex = 0;
		if (is$1(semantic, "bpmn:DataStoreReference")) {
			if (!isPointInsideBBox(parentElement, getMid(bounds))) parentElement = this._canvas.findRoot(parentElement);
		}
		this._canvas.addShape(element, parentElement, parentIndex);
	} else if (is$1(di, "bpmndi:BPMNEdge")) {
		var source = this._getSource(semantic), target = this._getTarget(semantic);
		hidden = parentElement && (parentElement.hidden || parentElement.collapsed);
		element = this._elementFactory.createConnection(elementData(semantic, di, {
			hidden,
			source,
			target,
			waypoints: getWaypoints(di, source, target)
		}));
		if (is$1(semantic, "bpmn:DataAssociation")) parentElement = this._canvas.findRoot(parentElement);
		this._canvas.addConnection(element, parentElement, parentIndex);
	} else throw new Error(`unknown di ${elementToString(di)} for element ${elementToString(semantic)}`);
	if (isLabelExternal(semantic) && getLabel(element)) this.addLabel(semantic, di, element);
	this._eventBus.fire("bpmnElement.added", { element });
	return element;
};
BpmnImporter.prototype._attachBoundary = function(boundarySemantic, boundaryElement) {
	var hostSemantic = boundarySemantic.attachedToRef;
	if (!hostSemantic) throw new Error(`missing ${elementToString(boundarySemantic)}#attachedToRef`);
	var host = this._elementRegistry.get(hostSemantic.id), attachers = host && host.attachers;
	if (!host) throw notYetDrawn(boundarySemantic, hostSemantic, "attachedToRef");
	boundaryElement.host = host;
	if (!attachers) host.attachers = attachers = [];
	if (attachers.indexOf(boundaryElement) === -1) attachers.push(boundaryElement);
};
BpmnImporter.prototype.addLabel = function(semantic, di, element) {
	var bounds = getExternalLabelBounds(di, element), text = getLabel(element), label;
	if (text && di.label && di.label.bounds && bounds.width > 0) {
		var dimensions = this._textRenderer.getDimensions(text, {
			box: bounds,
			style: this._textRenderer.getExternalStyle()
		});
		bounds = assign({}, bounds, { height: Math.ceil(dimensions.height) });
	} else if (text) bounds = this._textRenderer.getExternalLabelBounds(bounds, text);
	label = this._elementFactory.createLabel(elementData(semantic, di, {
		id: semantic.id + "_label",
		labelTarget: element,
		type: "label",
		hidden: element.hidden || !getLabel(element),
		x: Math.round(bounds.x),
		y: Math.round(bounds.y),
		width: Math.round(bounds.width),
		height: Math.round(bounds.height)
	}));
	return this._canvas.addShape(label, element.parent);
};
BpmnImporter.prototype._getConnectedElement = function(semantic, side) {
	var element, refSemantic, type = semantic.$type;
	refSemantic = semantic[side + "Ref"];
	if (side === "source" && type === "bpmn:DataInputAssociation") refSemantic = refSemantic && refSemantic[0];
	if (side === "source" && type === "bpmn:DataOutputAssociation" || side === "target" && type === "bpmn:DataInputAssociation") refSemantic = semantic.$parent;
	element = refSemantic && this._getElement(refSemantic);
	if (element) return element;
	if (refSemantic) throw notYetDrawn(semantic, refSemantic, side + "Ref");
	else throw new Error(`${elementToString(semantic)}#${side} Ref not specified`);
};
BpmnImporter.prototype._getSource = function(semantic) {
	return this._getConnectedElement(semantic, "source");
};
BpmnImporter.prototype._getTarget = function(semantic) {
	return this._getConnectedElement(semantic, "target");
};
BpmnImporter.prototype._getElement = function(semantic) {
	return this._elementRegistry.get(semantic.id);
};
function isPointInsideBBox(bbox, point) {
	var x = point.x, y = point.y;
	return x >= bbox.x && x <= bbox.x + bbox.width && y >= bbox.y && y <= bbox.y + bbox.height;
}
function isFrameElement(semantic) {
	return is$1(semantic, "bpmn:Group");
}
// ../../node_modules/bpmn-js/lib/core/index.js
var core_default = { __depends__: [draw_default, {
	__depends__: [translate_default],
	bpmnImporter: ["type", BpmnImporter]
}] };
// ../../node_modules/diagram-js/lib/features/root-elements/RootElementsBehavior.js
function RootElementsBehavior(canvas, injector) {
	injector.invoke(CommandInterceptor, this);
	this.executed(function(event) {
		var context = event.context;
		if (context.rootElement) canvas.setRootElement(context.rootElement);
		else context.rootElement = canvas.getRootElement();
	});
	this.revert(function(event) {
		var context = event.context;
		if (context.rootElement) canvas.setRootElement(context.rootElement);
	});
}
e(RootElementsBehavior, CommandInterceptor);
RootElementsBehavior.$inject = ["canvas", "injector"];
// ../../node_modules/diagram-js/lib/features/root-elements/index.js
var root_elements_default = {
	__init__: ["rootElementsBehavior"],
	rootElementsBehavior: ["type", RootElementsBehavior]
};
// ../../node_modules/bpmn-js/lib/util/DrilldownUtil.js
var planeSuffix = "_plane";
function getShapeIdFromPlane(element) {
	return removePlaneSuffix(element.id);
}
function getPlaneIdFromShape(element) {
	var id = element.id;
	if (is$1(element, "bpmn:SubProcess")) return addPlaneSuffix(id);
	return id;
}
function toPlaneId(id) {
	return addPlaneSuffix(id);
}
function isPlane(element) {
	var di = getDi(element);
	return is$1(di, "bpmndi:BPMNPlane");
}
function addPlaneSuffix(id) {
	return id + planeSuffix;
}
function removePlaneSuffix(id) {
	return id.replace(new RegExp(planeSuffix + "$"), "");
}
// ../../node_modules/bpmn-js/lib/features/drilldown/DrilldownBreadcrumbs.js
init_dist();
var OPEN_CLASS = "bjs-breadcrumbs-shown";
function DrilldownBreadcrumbs(eventBus, elementRegistry, canvas) {
	var breadcrumbs = domify("<ul class=\"bjs-breadcrumbs\"></ul>");
	var container = canvas.getContainer();
	var containerClasses = classes(container);
	container.appendChild(breadcrumbs);
	var businessObjectParents = [];
	eventBus.on("element.changed", function(event) {
		var shape = event.element, businessObject = getBusinessObject(shape);
		if (!find(businessObjectParents, function(element) {
			return element === businessObject;
		})) return;
		updateBreadcrumbs();
	});
	function updateBreadcrumbs(element) {
		if (element) businessObjectParents = getBusinessObjectParentChain(element);
		var path = businessObjectParents.flatMap(function(parent) {
			var parentPlane = canvas.findRoot(getPlaneIdFromShape(parent)) || canvas.findRoot(parent.id);
			if (!parentPlane && is$1(parent, "bpmn:Process")) {
				var participant = elementRegistry.find(function(element) {
					var businessObject = getBusinessObject(element);
					return businessObject && businessObject.get("processRef") === parent;
				});
				parentPlane = participant && canvas.findRoot(participant.id);
			}
			if (!parentPlane) return [];
			return [{
				parent,
				parentPlane
			}];
		});
		breadcrumbs.innerHTML = "";
		var visible = path.length > 1;
		containerClasses.toggle(OPEN_CLASS, visible);
		path.forEach(function(entry, index) {
			var parent = entry.parent, parentPlane = entry.parentPlane, title = escapeHTML(parent.name || parent.id);
			var isCurrent = index === path.length - 1;
			var crumb;
			if (isCurrent) crumb = domify("<li><span class=\"bjs-crumb\" title=\"" + title + "\">" + title + "</span></li>");
			else {
				var href = "#" + escapeHTML(parent.id);
				crumb = domify("<li><a class=\"bjs-crumb\" href=\"" + href + "\" title=\"" + title + "\">" + title + "</a></li>");
				crumb.addEventListener("click", function(event) {
					event.preventDefault();
					canvas.setRootElement(parentPlane);
				});
			}
			breadcrumbs.appendChild(crumb);
		});
	}
	eventBus.on("root.set", function(event) {
		updateBreadcrumbs(event.element);
	});
}
DrilldownBreadcrumbs.$inject = [
	"eventBus",
	"elementRegistry",
	"canvas"
];
function getBusinessObjectParentChain(child) {
	var businessObject = getBusinessObject(child);
	var parents = [];
	for (var element = businessObject; element; element = element.$parent) if (is$1(element, "bpmn:SubProcess") || is$1(element, "bpmn:Process")) parents.push(element);
	return parents.reverse();
}
// ../../node_modules/bpmn-js/lib/features/drilldown/DrilldownCentering.js
function DrilldownCentering(eventBus, canvas) {
	var currentRoot = null;
	var positionMap = new Map$1();
	eventBus.on("root.set", function(event) {
		var newRoot = event.element;
		var currentViewbox = canvas.viewbox();
		var storedViewbox = positionMap.get(newRoot);
		positionMap.set(currentRoot, {
			x: currentViewbox.x,
			y: currentViewbox.y,
			zoom: currentViewbox.scale
		});
		currentRoot = newRoot;
		if (!is$1(newRoot, "bpmn:SubProcess") && !storedViewbox) return;
		storedViewbox = storedViewbox || {
			x: 0,
			y: 0,
			zoom: 1
		};
		var dx = (currentViewbox.x - storedViewbox.x) * currentViewbox.scale, dy = (currentViewbox.y - storedViewbox.y) * currentViewbox.scale;
		if (dx !== 0 || dy !== 0) canvas.scroll({
			dx,
			dy
		});
		if (storedViewbox.zoom !== currentViewbox.scale) canvas.zoom(storedViewbox.zoom, {
			x: 0,
			y: 0
		});
	});
	eventBus.on("diagram.clear", function() {
		positionMap.clear();
		currentRoot = null;
	});
}
DrilldownCentering.$inject = ["eventBus", "canvas"];
function Map$1() {
	this._entries = [];
	this.set = function(key, value) {
		var found = false;
		for (var k in this._entries) if (this._entries[k][0] === key) {
			this._entries[k][1] = value;
			found = true;
			break;
		}
		if (!found) this._entries.push([key, value]);
	};
	this.get = function(key) {
		for (var k in this._entries) if (this._entries[k][0] === key) return this._entries[k][1];
		return null;
	};
	this.clear = function() {
		this._entries.length = 0;
	};
	this.remove = function(key) {
		var idx = -1;
		for (var k in this._entries) if (this._entries[k][0] === key) {
			idx = k;
			break;
		}
		if (idx !== -1) this._entries.splice(idx, 1);
	};
}
// ../../node_modules/bpmn-js/lib/features/drilldown/SubprocessCompatibility.js
var DEFAULT_POSITION = {
	x: 180,
	y: 160
};
function SubprocessCompatibility(eventBus, moddle) {
	this._eventBus = eventBus;
	this._moddle = moddle;
	var self = this;
	eventBus.on("import.render.start", 1500, function(e, context) {
		self._handleImport(context.definitions);
	});
}
SubprocessCompatibility.prototype._handleImport = function(definitions) {
	if (!definitions.diagrams) return;
	var self = this;
	this._definitions = definitions;
	this._processToDiagramMap = {};
	definitions.diagrams.forEach(function(diagram) {
		if (!diagram.plane || !diagram.plane.bpmnElement) return;
		self._processToDiagramMap[diagram.plane.bpmnElement.id] = diagram;
	});
	definitions.diagrams.filter((diagram) => diagram.plane).flatMap((diagram) => self._createNewDiagrams(diagram.plane)).forEach(function(diagram) {
		self._movePlaneElementsToOrigin(diagram.plane);
	});
};
SubprocessCompatibility.prototype._createNewDiagrams = function(plane) {
	var self = this;
	var collapsedElements = [];
	var elementsToMove = [];
	plane.get("planeElement").forEach(function(diElement) {
		var businessObject = diElement.bpmnElement;
		if (!businessObject) return;
		var parent = businessObject.$parent;
		if (is$1(businessObject, "bpmn:SubProcess") && !diElement.isExpanded) collapsedElements.push(businessObject);
		if (shouldMoveToPlane(businessObject, plane)) elementsToMove.push({
			diElement,
			parent
		});
	});
	var newDiagrams = [];
	collapsedElements.forEach(function(element) {
		if (!self._processToDiagramMap[element.id]) {
			var diagram = self._createDiagram(element);
			self._processToDiagramMap[element.id] = diagram;
			newDiagrams.push(diagram);
		}
	});
	elementsToMove.forEach(function(element) {
		var diElement = element.diElement;
		var parent = element.parent;
		while (parent && collapsedElements.indexOf(parent) === -1) parent = parent.$parent;
		if (!parent) return;
		var diagram = self._processToDiagramMap[parent.id];
		self._moveToDiPlane(diElement, diagram.plane);
	});
	return newDiagrams;
};
SubprocessCompatibility.prototype._movePlaneElementsToOrigin = function(plane) {
	var elements = plane.get("planeElement");
	var planeBounds = getPlaneBounds(plane);
	var offset = {
		x: planeBounds.x - DEFAULT_POSITION.x,
		y: planeBounds.y - DEFAULT_POSITION.y
	};
	elements.forEach(function(diElement) {
		if (diElement.waypoint) diElement.waypoint.forEach(function(waypoint) {
			waypoint.x = waypoint.x - offset.x;
			waypoint.y = waypoint.y - offset.y;
		});
		else if (diElement.bounds) {
			diElement.bounds.x = diElement.bounds.x - offset.x;
			diElement.bounds.y = diElement.bounds.y - offset.y;
		}
	});
};
SubprocessCompatibility.prototype._moveToDiPlane = function(diElement, newPlane) {
	var parentPlaneElement = findRootDiagram(diElement).plane.get("planeElement");
	parentPlaneElement.splice(parentPlaneElement.indexOf(diElement), 1);
	newPlane.get("planeElement").push(diElement);
};
SubprocessCompatibility.prototype._createDiagram = function(businessObject) {
	var plane = this._moddle.create("bpmndi:BPMNPlane", { bpmnElement: businessObject });
	var diagram = this._moddle.create("bpmndi:BPMNDiagram", { plane });
	plane.$parent = diagram;
	plane.bpmnElement = businessObject;
	diagram.$parent = this._definitions;
	this._definitions.diagrams.push(diagram);
	return diagram;
};
SubprocessCompatibility.$inject = ["eventBus", "moddle"];
function findRootDiagram(element) {
	if (is$1(element, "bpmndi:BPMNDiagram")) return element;
	else return findRootDiagram(element.$parent);
}
function getPlaneBounds(plane) {
	var planeTrbl = {
		top: 1e400,
		right: -1e400,
		bottom: -1e400,
		left: 1e400
	};
	plane.planeElement.forEach(function(element) {
		if (!element.bounds) return;
		var trbl = asTRBL(element.bounds);
		planeTrbl.top = Math.min(trbl.top, planeTrbl.top);
		planeTrbl.left = Math.min(trbl.left, planeTrbl.left);
	});
	return asBounds(planeTrbl);
}
function shouldMoveToPlane(businessObject, plane) {
	var parent = businessObject.$parent;
	if (!is$1(parent, "bpmn:SubProcess") || parent === plane.bpmnElement) return false;
	if (isAny$1(businessObject, ["bpmn:DataInputAssociation", "bpmn:DataOutputAssociation"])) return false;
	return true;
}
// ../../node_modules/bpmn-js/lib/features/drilldown/DrilldownOverlayBehavior.js
var LOW_PRIORITY$3 = 250;
var ARROW_DOWN_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" viewBox=\"0 0 16 16\"><path fill-rule=\"evenodd\" d=\"M4.81801948,3.50735931 L10.4996894,9.1896894 L10.5,4 L12,4 L12,12 L4,12 L4,10.5 L9.6896894,10.4996894 L3.75735931,4.56801948 C3.46446609,4.27512627 3.46446609,3.80025253 3.75735931,3.50735931 C4.05025253,3.21446609 4.52512627,3.21446609 4.81801948,3.50735931 Z\"/></svg>";
var EMPTY_MARKER = "bjs-drilldown-empty";
function DrilldownOverlayBehavior(canvas, eventBus, elementRegistry, overlays, translate) {
	CommandInterceptor.call(this, eventBus);
	this._canvas = canvas;
	this._eventBus = eventBus;
	this._elementRegistry = elementRegistry;
	this._overlays = overlays;
	this._translate = translate;
	var self = this;
	this.executed("shape.toggleCollapse", LOW_PRIORITY$3, function(context) {
		var shape = context.shape;
		if (self._canDrillDown(shape)) self._addOverlay(shape);
		else self._removeOverlay(shape);
	}, true);
	this.reverted("shape.toggleCollapse", LOW_PRIORITY$3, function(context) {
		var shape = context.shape;
		if (self._canDrillDown(shape)) self._addOverlay(shape);
		else self._removeOverlay(shape);
	}, true);
	this.executed([
		"shape.create",
		"shape.move",
		"shape.delete"
	], LOW_PRIORITY$3, function(context) {
		var oldParent = context.oldParent, newParent = context.newParent || context.parent, shape = context.shape;
		if (self._canDrillDown(shape)) self._addOverlay(shape);
		self._updateDrilldownOverlay(oldParent);
		self._updateDrilldownOverlay(newParent);
		self._updateDrilldownOverlay(shape);
	}, true);
	this.reverted([
		"shape.create",
		"shape.move",
		"shape.delete"
	], LOW_PRIORITY$3, function(context) {
		var oldParent = context.oldParent, newParent = context.newParent || context.parent, shape = context.shape;
		if (self._canDrillDown(shape)) self._addOverlay(shape);
		self._updateDrilldownOverlay(oldParent);
		self._updateDrilldownOverlay(newParent);
		self._updateDrilldownOverlay(shape);
	}, true);
	eventBus.on("import.render.complete", function() {
		elementRegistry.filter(function(e) {
			return self._canDrillDown(e);
		}).map(function(el) {
			self._addOverlay(el);
		});
	});
}
e(DrilldownOverlayBehavior, CommandInterceptor);
DrilldownOverlayBehavior.prototype._updateDrilldownOverlay = function(shape) {
	var canvas = this._canvas;
	if (!shape) return;
	var root = canvas.findRoot(shape);
	if (root) this._updateOverlayVisibility(root);
};
DrilldownOverlayBehavior.prototype._canDrillDown = function(element) {
	var canvas = this._canvas;
	return is$1(element, "bpmn:SubProcess") && canvas.findRoot(getPlaneIdFromShape(element));
};
DrilldownOverlayBehavior.prototype._updateOverlayVisibility = function(element) {
	var overlays = this._overlays;
	var businessObject = getBusinessObject(element);
	var overlay = overlays.get({
		element: businessObject.id,
		type: "drilldown"
	})[0];
	if (!overlay) return;
	var hasFlowElements = businessObject && businessObject.get("flowElements") && businessObject.get("flowElements").length;
	classes(overlay.html).toggle(EMPTY_MARKER, !hasFlowElements);
};
DrilldownOverlayBehavior.prototype._addOverlay = function(element) {
	var canvas = this._canvas, overlays = this._overlays, bo = getBusinessObject(element);
	if (overlays.get({
		element,
		type: "drilldown"
	}).length) this._removeOverlay(element);
	var button = domify("<button type=\"button\" class=\"bjs-drilldown\">" + ARROW_DOWN_SVG + "</button>"), elementName = bo.get("name") || bo.get("id"), title = this._translate("Open {element}", { element: elementName });
	button.setAttribute("title", title);
	button.addEventListener("click", function() {
		canvas.setRootElement(canvas.findRoot(getPlaneIdFromShape(element)));
	});
	overlays.add(element, "drilldown", {
		position: {
			bottom: -7,
			right: -8
		},
		html: button
	});
	this._updateOverlayVisibility(element);
};
DrilldownOverlayBehavior.prototype._removeOverlay = function(element) {
	this._overlays.remove({
		element,
		type: "drilldown"
	});
};
DrilldownOverlayBehavior.$inject = [
	"canvas",
	"eventBus",
	"elementRegistry",
	"overlays",
	"translate"
];
// ../../node_modules/bpmn-js/lib/features/drilldown/index.js
var drilldown_default = {
	__depends__: [
		overlays_default,
		change_support_default,
		root_elements_default
	],
	__init__: [
		"drilldownBreadcrumbs",
		"drilldownOverlayBehavior",
		"drilldownCentering",
		"subprocessCompatibility"
	],
	drilldownBreadcrumbs: ["type", DrilldownBreadcrumbs],
	drilldownCentering: ["type", DrilldownCentering],
	drilldownOverlayBehavior: ["type", DrilldownOverlayBehavior],
	subprocessCompatibility: ["type", SubprocessCompatibility]
};
// ../../node_modules/bpmn-js/lib/Viewer.js
function Viewer(options) {
	BaseViewer.call(this, options);
}
e(Viewer, BaseViewer);
Viewer.prototype._modules = [
	core_default,
	drilldown_default,
	overlays_default,
	selection_default,
	translate_default
];
Viewer.prototype._moddleExtensions = {};
// ../../node_modules/diagram-js/lib/features/keep-selection-visible/KeepSelectionVisible.js
init_dist();
var UPDATE_DEBOUNCE_INTERVAL = 300;
function KeepSelectionVisible(eventBus, canvas, selection) {
	this._selectionWasVisible = false;
	const updateSelectionVisible = debounce(() => {
		this._selectionWasVisible = isSelectionVisible();
	}, UPDATE_DEBOUNCE_INTERVAL);
	eventBus.on("canvas.viewbox.changed", updateSelectionVisible);
	eventBus.on("selection.changed", updateSelectionVisible);
	eventBus.on("diagram.destroy", () => {
		updateSelectionVisible.cancel();
	});
	eventBus.on("canvas.resized", () => {
		var selected = selection.get();
		if (!selected.length) return;
		if (!this._selectionWasVisible) return;
		if (isSelectionVisible()) return;
		var currentRoot = canvas.getRootElement();
		canvas.scrollToElement(selected.concat(currentRoot));
	});
	function isSelectionVisible() {
		var selected = selection.get();
		if (!selected.length) return false;
		var selectionBBox = getBBox(selected);
		var viewbox = canvas.viewbox();
		var elementTrbl = asTRBL(selectionBBox);
		var viewboxTrbl = asTRBL(viewbox);
		return elementTrbl.left >= viewboxTrbl.left && elementTrbl.right <= viewboxTrbl.right && elementTrbl.top >= viewboxTrbl.top && elementTrbl.bottom <= viewboxTrbl.bottom;
	}
	this._flush = updateSelectionVisible.flush;
}
KeepSelectionVisible.$inject = [
	"eventBus",
	"canvas",
	"selection"
];
// ../../node_modules/diagram-js/lib/features/keep-selection-visible/index.js
var keep_selection_visible_default = {
	__init__: ["keepSelectionVisible"],
	__depends__: [selection_default],
	keepSelectionVisible: ["type", KeepSelectionVisible]
};
// ../../node_modules/bpmn-js/lib/NavigatedViewer.js
function NavigatedViewer(options) {
	Viewer.call(this, options);
}
e(NavigatedViewer, Viewer);
NavigatedViewer.prototype._navigationModules = [
	keep_selection_visible_default,
	keyboard_move_default,
	movecanvas_default,
	zoomscroll_default
];
NavigatedViewer.prototype._modules = [].concat(Viewer.prototype._modules, NavigatedViewer.prototype._navigationModules);
// ../../node_modules/bpmn-js/lib/features/modeling/util/ModelingUtil.js
init_dist();
function getParent(element, anyType) {
	if (isString(anyType)) anyType = [anyType];
	while (element = element.parent) if (isAny$1(element, anyType)) return element;
	return null;
}
function isDirectionHorizontal(element, elementRegistry) {
	var parent = getParent(element, "bpmn:Process");
	if (parent) return true;
	var types = ["bpmn:Participant", "bpmn:Lane"];
	parent = getParent(element, types);
	if (parent) return isHorizontal(parent);
	else if (isAny$1(element, types)) return isHorizontal(element);
	var process = getBusinessObject(element);
	for (; process; process = process.$parent) if (is$1(process, "bpmn:Process")) break;
	if (!elementRegistry) return true;
	var pool = elementRegistry.find(function(shape) {
		var businessObject = getBusinessObject(shape);
		return businessObject && businessObject.get("processRef") === process;
	});
	if (!pool) return true;
	return isHorizontal(pool);
}
// ../../node_modules/bpmn-js/lib/features/modeling/util/LaneUtil.js
var abs = Math.abs;
function getTRBLResize(oldBounds, newBounds) {
	return substractTRBL(asTRBL(newBounds), asTRBL(oldBounds));
}
var LANE_PARENTS = [
	"bpmn:Participant",
	"bpmn:Process",
	"bpmn:SubProcess"
];
function collectLanes(shape, collectedShapes) {
	collectedShapes = collectedShapes || [];
	shape.children.filter(function(s) {
		if (is$1(s, "bpmn:Lane")) {
			collectLanes(s, collectedShapes);
			collectedShapes.push(s);
		}
	});
	return collectedShapes;
}
function getChildLanes(shape) {
	return shape.children.filter(function(c) {
		return is$1(c, "bpmn:Lane");
	});
}
function getLanesRoot(shape) {
	return getParent(shape, LANE_PARENTS) || shape;
}
function computeLanesResize(shape, newBounds) {
	var rootElement = getLanesRoot(shape);
	var allLanes = collectLanes(rootElement, is$1(rootElement, "bpmn:Process") ? [] : [rootElement]), shapeTrbl = asTRBL(shape), shapeNewTrbl = asTRBL(newBounds), trblResize = getTRBLResize(shape, newBounds), resizeNeeded = [];
	var isHorizontalLane = isHorizontal(shape);
	allLanes.forEach(function(other) {
		if (other === shape) return;
		var topResize = isHorizontalLane ? 0 : trblResize.top, rightResize = isHorizontalLane ? trblResize.right : 0, bottomResize = isHorizontalLane ? 0 : trblResize.bottom, leftResize = isHorizontalLane ? trblResize.left : 0;
		var otherTrbl = asTRBL(other);
		if (trblResize.top) {
			if (abs(otherTrbl.bottom - shapeTrbl.top) < 10) bottomResize = shapeNewTrbl.top - otherTrbl.bottom;
			if (abs(otherTrbl.top - shapeTrbl.top) < 5) topResize = shapeNewTrbl.top - otherTrbl.top;
		}
		if (trblResize.left) {
			if (abs(otherTrbl.right - shapeTrbl.left) < 10) rightResize = shapeNewTrbl.left - otherTrbl.right;
			if (abs(otherTrbl.left - shapeTrbl.left) < 5) leftResize = shapeNewTrbl.left - otherTrbl.left;
		}
		if (trblResize.bottom) {
			if (abs(otherTrbl.top - shapeTrbl.bottom) < 10) topResize = shapeNewTrbl.bottom - otherTrbl.top;
			if (abs(otherTrbl.bottom - shapeTrbl.bottom) < 5) bottomResize = shapeNewTrbl.bottom - otherTrbl.bottom;
		}
		if (trblResize.right) {
			if (abs(otherTrbl.left - shapeTrbl.right) < 10) leftResize = shapeNewTrbl.right - otherTrbl.left;
			if (abs(otherTrbl.right - shapeTrbl.right) < 5) rightResize = shapeNewTrbl.right - otherTrbl.right;
		}
		if (topResize || rightResize || bottomResize || leftResize) resizeNeeded.push({
			shape: other,
			newBounds: resizeTRBL(other, {
				top: topResize,
				right: rightResize,
				bottom: bottomResize,
				left: leftResize
			})
		});
	});
	return resizeNeeded;
}
// ../../node_modules/bpmn-js/lib/features/modeling/behavior/util/LineIntersect.js
function lineIntersect(l1s, l1e, l2s, l2e) {
	var denominator = (l2e.y - l2s.y) * (l1e.x - l1s.x) - (l2e.x - l2s.x) * (l1e.y - l1s.y), a, b, c, numerator;
	if (denominator == 0) return null;
	a = l1s.y - l2s.y;
	b = l1s.x - l2s.x;
	numerator = (l2e.x - l2s.x) * a - (l2e.y - l2s.y) * b;
	c = numerator / denominator;
	return {
		x: Math.round(l1s.x + c * (l1e.x - l1s.x)),
		y: Math.round(l1s.y + c * (l1e.y - l1s.y))
	};
}
// ../../node_modules/bpmn-js/lib/features/modeling/behavior/ImportDockingFix.js
function ImportDockingFix(eventBus) {
	function adjustDocking(startPoint, nextPoint, elementMid) {
		var elementTop = {
			x: elementMid.x,
			y: elementMid.y - 50
		};
		var elementLeft = {
			x: elementMid.x - 50,
			y: elementMid.y
		};
		var verticalIntersect = lineIntersect(startPoint, nextPoint, elementMid, elementTop), horizontalIntersect = lineIntersect(startPoint, nextPoint, elementMid, elementLeft);
		var centerIntersect;
		if (verticalIntersect && horizontalIntersect) {
			if (getDistance(verticalIntersect, elementMid) > getDistance(horizontalIntersect, elementMid)) centerIntersect = horizontalIntersect;
			else centerIntersect = verticalIntersect;
		} else centerIntersect = verticalIntersect || horizontalIntersect;
		startPoint.original = centerIntersect;
	}
	function fixDockings(connection) {
		var waypoints = connection.waypoints;
		adjustDocking(waypoints[0], waypoints[1], getMid(connection.source));
		adjustDocking(waypoints[waypoints.length - 1], waypoints[waypoints.length - 2], getMid(connection.target));
	}
	eventBus.on("bpmnElement.added", function(e) {
		var element = e.element;
		if (element.waypoints) fixDockings(element);
	});
}
ImportDockingFix.$inject = ["eventBus"];
function getDistance(p1, p2) {
	return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
}
// ../../node_modules/bpmn-js/lib/features/modeling/BpmnUpdater.js
init_dist();
function BpmnUpdater(eventBus, bpmnFactory, connectionDocking) {
	CommandInterceptor.call(this, eventBus);
	this._bpmnFactory = bpmnFactory;
	var self = this;
	function cropConnection(e) {
		var context = e.context, hints = context.hints || {}, connection;
		if (!context.cropped && hints.createElementsBehavior !== false) {
			connection = context.connection;
			connection.waypoints = connectionDocking.getCroppedWaypoints(connection);
			context.cropped = true;
		}
	}
	this.executed(["connection.layout", "connection.create"], cropConnection);
	this.reverted(["connection.layout"], function(e) {
		delete e.context.cropped;
	});
	function updateParent(e) {
		var context = e.context;
		self.updateParent(context.shape || context.connection, context.oldParent);
	}
	function reverseUpdateParent(e) {
		var context = e.context;
		var element = context.shape || context.connection, oldParent = context.parent || context.newParent;
		self.updateParent(element, oldParent);
	}
	this.executed([
		"shape.move",
		"shape.create",
		"shape.delete",
		"connection.create",
		"connection.move",
		"connection.delete"
	], ifBpmn(updateParent));
	this.reverted([
		"shape.move",
		"shape.create",
		"shape.delete",
		"connection.create",
		"connection.move",
		"connection.delete"
	], ifBpmn(reverseUpdateParent));
	function updateRoot(event) {
		var children = event.context.oldRoot.children;
		forEach(children, function(child) {
			if (is$1(child, "bpmn:BaseElement")) self.updateParent(child);
		});
	}
	this.executed(["canvas.updateRoot"], updateRoot);
	this.reverted(["canvas.updateRoot"], updateRoot);
	function updateBounds(e) {
		var shape = e.context.shape;
		if (!is$1(shape, "bpmn:BaseElement")) return;
		self.updateBounds(shape);
	}
	this.executed([
		"shape.move",
		"shape.create",
		"shape.resize"
	], ifBpmn(function(event) {
		if (event.context.shape.type === "label") return;
		updateBounds(event);
	}));
	this.reverted([
		"shape.move",
		"shape.create",
		"shape.resize"
	], ifBpmn(function(event) {
		if (event.context.shape.type === "label") return;
		updateBounds(event);
	}));
	eventBus.on("shape.changed", function(event) {
		if (event.element.type === "label") updateBounds({ context: { shape: event.element } });
	});
	function updateConnection(e) {
		self.updateConnection(e.context);
	}
	this.executed([
		"connection.create",
		"connection.move",
		"connection.delete",
		"connection.reconnect"
	], ifBpmn(updateConnection));
	this.reverted([
		"connection.create",
		"connection.move",
		"connection.delete",
		"connection.reconnect"
	], ifBpmn(updateConnection));
	function updateConnectionWaypoints(e) {
		self.updateConnectionWaypoints(e.context.connection);
	}
	this.executed([
		"connection.layout",
		"connection.move",
		"connection.updateWaypoints"
	], ifBpmn(updateConnectionWaypoints));
	this.reverted([
		"connection.layout",
		"connection.move",
		"connection.updateWaypoints"
	], ifBpmn(updateConnectionWaypoints));
	this.executed("connection.reconnect", ifBpmn(function(event) {
		var context = event.context, connection = context.connection, oldSource = context.oldSource, newSource = context.newSource, connectionBo = getBusinessObject(connection), oldSourceBo = getBusinessObject(oldSource), newSourceBo = getBusinessObject(newSource);
		if (connectionBo.conditionExpression && !isAny$1(newSourceBo, [
			"bpmn:Activity",
			"bpmn:ExclusiveGateway",
			"bpmn:InclusiveGateway"
		])) {
			context.oldConditionExpression = connectionBo.conditionExpression;
			delete connectionBo.conditionExpression;
		}
		if (oldSource !== newSource && oldSourceBo.default === connectionBo) {
			context.oldDefault = oldSourceBo.default;
			delete oldSourceBo.default;
		}
	}));
	this.reverted("connection.reconnect", ifBpmn(function(event) {
		var context = event.context, connection = context.connection, oldSource = context.oldSource, newSource = context.newSource, connectionBo = getBusinessObject(connection), oldSourceBo = getBusinessObject(oldSource), newSourceBo = getBusinessObject(newSource);
		if (context.oldConditionExpression) connectionBo.conditionExpression = context.oldConditionExpression;
		if (context.oldDefault) {
			oldSourceBo.default = context.oldDefault;
			delete newSourceBo.default;
		}
	}));
	function updateAttachment(e) {
		self.updateAttachment(e.context);
	}
	this.executed(["element.updateAttachment"], ifBpmn(updateAttachment));
	this.reverted(["element.updateAttachment"], ifBpmn(updateAttachment));
	this.executed("element.updateLabel", ifBpmn(updateBPMNLabel));
	this.reverted("element.updateLabel", ifBpmn(updateBPMNLabel));
	function updateBPMNLabel(event) {
		const { element } = event.context, label = getLabel(element);
		const di = getDi(element), diLabel = di && di.get("label");
		if (isLabelExternal(element) || isPlane(element)) return;
		if (label && !diLabel) di.set("label", bpmnFactory.create("bpmndi:BPMNLabel"));
		else if (!label && diLabel) di.set("label", void 0);
	}
	this.executed("shape.delete", ifBpmn(function(event) {
		const context = event.context, labelTarget = context.labelTarget, di = labelTarget && getDi(labelTarget), diLabel = di && di.get("label");
		if (!diLabel) return;
		context.oldDiLabel = diLabel;
		di.set("label", void 0);
	}));
	this.reverted("shape.delete", ifBpmn(function(event) {
		const { labelTarget, oldDiLabel } = event.context;
		if (oldDiLabel) getDi(labelTarget).set("label", oldDiLabel);
	}));
}
e(BpmnUpdater, CommandInterceptor);
BpmnUpdater.$inject = [
	"eventBus",
	"bpmnFactory",
	"connectionDocking"
];
BpmnUpdater.prototype.updateAttachment = function(context) {
	var shape = context.shape, businessObject = shape.businessObject, host = shape.host;
	businessObject.attachedToRef = host && host.businessObject;
};
BpmnUpdater.prototype.updateParent = function(element, oldParent) {
	if (isLabel$3(element)) return;
	if (is$1(element, "bpmn:DataStoreReference") && element.parent && is$1(element.parent, "bpmn:Collaboration")) return;
	var parentShape = element.parent;
	var businessObject = element.businessObject, di = getDi(element), parentBusinessObject = parentShape && parentShape.businessObject, parentDi = getDi(parentShape);
	if (is$1(element, "bpmn:FlowNode")) this.updateFlowNodeRefs(businessObject, parentBusinessObject, oldParent && oldParent.businessObject);
	if (is$1(element, "bpmn:DataOutputAssociation")) {
		if (element.source) parentBusinessObject = element.source.businessObject;
		else parentBusinessObject = null;
	}
	if (is$1(element, "bpmn:DataInputAssociation")) {
		if (element.target) parentBusinessObject = element.target.businessObject;
		else parentBusinessObject = null;
	}
	this.updateSemanticParent(businessObject, parentBusinessObject);
	if (is$1(element, "bpmn:DataObjectReference") && businessObject.dataObjectRef) this.updateSemanticParent(businessObject.dataObjectRef, parentBusinessObject);
	this.updateDiParent(di, parentDi);
};
BpmnUpdater.prototype.updateBounds = function(shape) {
	var di = getDi(shape), embeddedLabelBounds = getEmbeddedLabelBounds(shape);
	if (embeddedLabelBounds) {
		var embeddedLabelBoundsDelta = delta(embeddedLabelBounds, di.get("bounds"));
		assign(embeddedLabelBounds, {
			x: shape.x + embeddedLabelBoundsDelta.x,
			y: shape.y + embeddedLabelBoundsDelta.y
		});
	}
	var target = isLabel$3(shape) ? this._getLabel(di) : di;
	var bounds = target.bounds;
	if (!bounds) {
		bounds = this._bpmnFactory.createDiBounds();
		target.set("bounds", bounds);
	}
	assign(bounds, {
		x: shape.x,
		y: shape.y,
		width: shape.width,
		height: shape.height
	});
};
BpmnUpdater.prototype.updateFlowNodeRefs = function(businessObject, newContainment, oldContainment) {
	if (oldContainment === newContainment) return;
	var oldRefs, newRefs;
	if (is$1(oldContainment, "bpmn:Lane")) {
		oldRefs = oldContainment.get("flowNodeRef");
		remove$1(oldRefs, businessObject);
	}
	if (is$1(newContainment, "bpmn:Lane")) {
		newRefs = newContainment.get("flowNodeRef");
		add(newRefs, businessObject);
	}
};
BpmnUpdater.prototype.updateDiConnection = function(connection, newSource, newTarget) {
	var connectionDi = getDi(connection), newSourceDi = getDi(newSource), newTargetDi = getDi(newTarget);
	if (connectionDi.sourceElement && connectionDi.sourceElement.bpmnElement !== getBusinessObject(newSource)) connectionDi.sourceElement = newSource && newSourceDi;
	if (connectionDi.targetElement && connectionDi.targetElement.bpmnElement !== getBusinessObject(newTarget)) connectionDi.targetElement = newTarget && newTargetDi;
};
BpmnUpdater.prototype.updateDiParent = function(di, parentDi) {
	if (parentDi && !is$1(parentDi, "bpmndi:BPMNPlane")) parentDi = parentDi.$parent;
	if (di.$parent === parentDi) return;
	var planeElements = (parentDi || di.$parent).get("planeElement");
	if (parentDi) {
		planeElements.push(di);
		di.$parent = parentDi;
	} else {
		remove$1(planeElements, di);
		di.$parent = null;
	}
};
function getDefinitions(element) {
	while (element && !is$1(element, "bpmn:Definitions")) element = element.$parent;
	return element;
}
BpmnUpdater.prototype.getLaneSet = function(container) {
	var laneSet, laneSets;
	if (is$1(container, "bpmn:Lane")) {
		laneSet = container.childLaneSet;
		if (!laneSet) {
			laneSet = this._bpmnFactory.create("bpmn:LaneSet");
			container.childLaneSet = laneSet;
			laneSet.$parent = container;
		}
		return laneSet;
	}
	if (is$1(container, "bpmn:Participant")) container = container.processRef;
	laneSets = container.get("laneSets");
	laneSet = laneSets[0];
	if (!laneSet) {
		laneSet = this._bpmnFactory.create("bpmn:LaneSet");
		laneSet.$parent = container;
		laneSets.push(laneSet);
	}
	return laneSet;
};
BpmnUpdater.prototype.updateSemanticParent = function(businessObject, newParent, visualParent) {
	var containment;
	if (businessObject.$parent === newParent) return;
	if (is$1(businessObject, "bpmn:DataInput") || is$1(businessObject, "bpmn:DataOutput")) {
		if (is$1(newParent, "bpmn:Participant") && "processRef" in newParent) newParent = newParent.processRef;
		if ("ioSpecification" in newParent && newParent.ioSpecification === businessObject.$parent) return;
	}
	if (is$1(businessObject, "bpmn:Lane")) {
		if (newParent) newParent = this.getLaneSet(newParent);
		containment = "lanes";
	} else if (is$1(businessObject, "bpmn:FlowElement")) {
		if (newParent) {
			if (is$1(newParent, "bpmn:Participant")) newParent = newParent.processRef;
			else if (is$1(newParent, "bpmn:Lane")) do
				newParent = newParent.$parent.$parent;
			while (is$1(newParent, "bpmn:Lane"));
		}
		containment = "flowElements";
	} else if (is$1(businessObject, "bpmn:Artifact")) {
		while (newParent && !is$1(newParent, "bpmn:Process") && !is$1(newParent, "bpmn:SubProcess") && !is$1(newParent, "bpmn:Collaboration")) if (is$1(newParent, "bpmn:Participant")) {
			newParent = newParent.processRef;
			break;
		} else newParent = newParent.$parent;
		containment = "artifacts";
	} else if (is$1(businessObject, "bpmn:MessageFlow")) containment = "messageFlows";
	else if (is$1(businessObject, "bpmn:Participant")) {
		containment = "participants";
		var process = businessObject.processRef, definitions;
		if (process) {
			definitions = getDefinitions(businessObject.$parent || newParent);
			if (businessObject.$parent) {
				remove$1(definitions.get("rootElements"), process);
				process.$parent = null;
			}
			if (newParent) {
				add(definitions.get("rootElements"), process);
				process.$parent = definitions;
			}
		}
	} else if (is$1(businessObject, "bpmn:DataOutputAssociation")) containment = "dataOutputAssociations";
	else if (is$1(businessObject, "bpmn:DataInputAssociation")) containment = "dataInputAssociations";
	if (!containment) throw new Error(`no parent for <${businessObject.id}> in <${newParent.id}>`);
	var children;
	if (businessObject.$parent) {
		children = businessObject.$parent.get(containment);
		remove$1(children, businessObject);
	}
	if (!newParent) businessObject.$parent = null;
	else {
		children = newParent.get(containment);
		children.push(businessObject);
		businessObject.$parent = newParent;
	}
	if (visualParent) {
		var diChildren = visualParent.get(containment);
		remove$1(children, businessObject);
		if (newParent) {
			if (!diChildren) {
				diChildren = [];
				newParent.set(containment, diChildren);
			}
			diChildren.push(businessObject);
		}
	}
};
BpmnUpdater.prototype.updateConnectionWaypoints = function(connection) {
	getDi(connection).set("waypoint", this._bpmnFactory.createDiWaypoints(connection.waypoints));
};
BpmnUpdater.prototype.updateConnection = function(context) {
	var connection = context.connection, businessObject = getBusinessObject(connection), newSource = connection.source, newSourceBo = getBusinessObject(newSource), newTarget = connection.target, newTargetBo = getBusinessObject(connection.target), visualParent;
	if (!is$1(businessObject, "bpmn:DataAssociation")) {
		var inverseSet = is$1(businessObject, "bpmn:SequenceFlow");
		if (businessObject.sourceRef !== newSourceBo) {
			if (inverseSet) {
				remove$1(businessObject.sourceRef && businessObject.sourceRef.get("outgoing"), businessObject);
				if (newSourceBo && newSourceBo.get("outgoing")) newSourceBo.get("outgoing").push(businessObject);
			}
			businessObject.sourceRef = newSourceBo;
		}
		if (businessObject.targetRef !== newTargetBo) {
			if (inverseSet) {
				remove$1(businessObject.targetRef && businessObject.targetRef.get("incoming"), businessObject);
				if (newTargetBo && newTargetBo.get("incoming")) newTargetBo.get("incoming").push(businessObject);
			}
			businessObject.targetRef = newTargetBo;
		}
	} else if (is$1(businessObject, "bpmn:DataInputAssociation")) {
		businessObject.get("sourceRef")[0] = newSourceBo;
		visualParent = context.parent || context.newParent || newTargetBo;
		this.updateSemanticParent(businessObject, newTargetBo, visualParent);
	} else if (is$1(businessObject, "bpmn:DataOutputAssociation")) {
		visualParent = context.parent || context.newParent || newSourceBo;
		this.updateSemanticParent(businessObject, newSourceBo, visualParent);
		businessObject.targetRef = newTargetBo;
	}
	this.updateConnectionWaypoints(connection);
	this.updateDiConnection(connection, newSource, newTarget);
};
BpmnUpdater.prototype._getLabel = function(di) {
	if (!di.label) di.label = this._bpmnFactory.createDiLabel();
	return di.label;
};
function ifBpmn(fn) {
	return function(event) {
		var context = event.context, element = context.shape || context.connection || context.element;
		if (is$1(element, "bpmn:BaseElement")) fn(event);
	};
}
function getEmbeddedLabelBounds(shape) {
	if (!is$1(shape, "bpmn:Activity")) return;
	var di = getDi(shape);
	if (!di) return;
	var label = di.get("label");
	if (!label) return;
	return label.get("bounds");
}
// ../../node_modules/bpmn-js/lib/features/modeling/cmd/UpdateFlowNodeRefsHandler.js
var FLOW_NODE_REFS_ATTR = "flowNodeRef";
var LANES_ATTR = "lanes";
function UpdateFlowNodeRefsHandler() {}
UpdateFlowNodeRefsHandler.prototype._computeUpdates = function(flowNodeShapes, laneShapes) {
	var handledNodes = [];
	var updates = [];
	var participantCache = {};
	var allFlowNodeShapes = [];
	function isInLaneShape(element, laneShape) {
		var laneTrbl = asTRBL(laneShape);
		var elementMid = {
			x: element.x + element.width / 2,
			y: element.y + element.height / 2
		};
		return elementMid.x > laneTrbl.left && elementMid.x < laneTrbl.right && elementMid.y > laneTrbl.top && elementMid.y < laneTrbl.bottom;
	}
	function addFlowNodeShape(flowNodeShape) {
		if (handledNodes.indexOf(flowNodeShape) === -1) {
			allFlowNodeShapes.push(flowNodeShape);
			handledNodes.push(flowNodeShape);
		}
	}
	function getAllLaneShapes(flowNodeShape) {
		var root = getLanesRoot(flowNodeShape);
		if (!participantCache[root.id]) participantCache[root.id] = collectLanes(root);
		return participantCache[root.id];
	}
	function getNewLanes(flowNodeShape) {
		if (!flowNodeShape.parent) return [];
		return getAllLaneShapes(flowNodeShape).filter(function(l) {
			return isInLaneShape(flowNodeShape, l);
		}).map(function(shape) {
			return shape.businessObject;
		});
	}
	laneShapes.forEach(function(laneShape) {
		var root = getLanesRoot(laneShape);
		if (!root || handledNodes.indexOf(root) !== -1) return;
		root.children.filter(function(c) {
			return is$1(c, "bpmn:FlowNode");
		}).forEach(addFlowNodeShape);
		handledNodes.push(root);
	});
	flowNodeShapes.forEach(addFlowNodeShape);
	allFlowNodeShapes.forEach(function(flowNodeShape) {
		var flowNode = flowNodeShape.businessObject;
		var remove = flowNode.get(LANES_ATTR).slice(), add = getNewLanes(flowNodeShape);
		updates.push({
			flowNode,
			remove,
			add
		});
	});
	laneShapes.forEach(function(laneShape) {
		var lane = laneShape.businessObject;
		if (!laneShape.parent) lane.get(FLOW_NODE_REFS_ATTR).forEach(function(flowNode) {
			updates.push({
				flowNode,
				remove: [lane],
				add: []
			});
		});
	});
	return updates;
};
UpdateFlowNodeRefsHandler.prototype.execute = function(context) {
	var updates = context.updates;
	if (!updates) updates = context.updates = this._computeUpdates(context.flowNodeShapes, context.laneShapes);
	updates.forEach(function(update) {
		var flowNode = update.flowNode, lanes = flowNode.get(LANES_ATTR);
		update.remove.forEach(function(oldLane) {
			remove$1(lanes, oldLane);
			remove$1(oldLane.get(FLOW_NODE_REFS_ATTR), flowNode);
		});
		update.add.forEach(function(newLane) {
			add(lanes, newLane);
			add(newLane.get(FLOW_NODE_REFS_ATTR), flowNode);
		});
	});
	return [];
};
UpdateFlowNodeRefsHandler.prototype.revert = function(context) {
	context.updates.forEach(function(update) {
		var flowNode = update.flowNode, lanes = flowNode.get(LANES_ATTR);
		update.add.forEach(function(newLane) {
			remove$1(lanes, newLane);
			remove$1(newLane.get(FLOW_NODE_REFS_ATTR), flowNode);
		});
		update.remove.forEach(function(oldLane) {
			add(lanes, oldLane);
			add(oldLane.get(FLOW_NODE_REFS_ATTR), flowNode);
		});
	});
	return [];
};
// ../../node_modules/bpmn-js/lib/features/outline/OutlineUtil.js
var DATA_OBJECT_REFERENCE_OUTLINE_PATH = "M44.7648 11.3263L36.9892 2.64074C36.0451 1.58628 34.5651 0.988708 33.1904 0.988708H5.98667C3.22688 0.988708 0.989624 3.34892 0.989624 6.26039V55.0235C0.989624 57.9349 3.22688 60.2952 5.98667 60.2952H40.966C43.7257 60.2952 45.963 57.9349 45.963 55.0235V14.9459C45.963 13.5998 45.6407 12.3048 44.7648 11.3263Z";
var DATA_STORE_REFERENCE_OUTLINE_PATH = "M1.03845 48.1347C1.03845 49.3511 1.07295 50.758 1.38342 52.064C1.69949 53.3938 2.32428 54.7154 3.56383 55.6428C6.02533 57.4841 10.1161 58.7685 14.8212 59.6067C19.5772 60.4538 25.1388 60.8738 30.6831 60.8738C36.2276 60.8738 41.7891 60.4538 46.545 59.6067C51.2504 58.7687 55.3412 57.4842 57.8028 55.6429C59.0424 54.7156 59.6673 53.3938 59.9834 52.064C60.2938 50.7579 60.3285 49.351 60.3285 48.1344V13.8415C60.3285 12.6249 60.2938 11.218 59.9834 9.91171C59.6673 8.58194 59.0423 7.2602 57.8027 6.33294C55.341 4.49168 51.2503 3.20723 46.545 2.36914C41.7891 1.522 36.2276 1.10204 30.6831 1.10205C25.1388 1.10206 19.5772 1.52206 14.8213 2.36923C10.1162 3.20734 6.02543 4.49183 3.5639 6.33314C2.32433 7.26038 1.69951 8.58206 1.38343 9.91181C1.07295 11.2179 1.03845 12.6247 1.03845 13.8411V48.1347Z";
var DATA_OBJECT_REFERENCE_STANDARD_SIZE = {
	width: 36,
	height: 50
};
var DATA_STORE_REFERENCE_STANDARD_SIZE = {
	width: 50,
	height: 50
};
function createPath(path, attrs, OUTLINE_STYLE) {
	return create("path", {
		d: path,
		strokeWidth: 2,
		transform: `translate(${attrs.x}, ${attrs.y})`,
		...OUTLINE_STYLE
	});
}
// ../../node_modules/bpmn-js/lib/features/outline/OutlineProvider.js
init_dist();
var DEFAULT_OFFSET = 5;
function OutlineProvider(outline, styles) {
	this._styles = styles;
	outline.registerProvider(this);
}
OutlineProvider.$inject = ["outline", "styles"];
OutlineProvider.prototype.getOutline = function(element) {
	const OUTLINE_STYLE = this._styles.cls("djs-outline", ["no-fill"]);
	var outline;
	if (isExternalLabel(element)) {
		outline = create("rect");
		attr(outline, assign({
			x: -5,
			y: -5,
			rx: 4,
			width: element.width + 10,
			height: element.height + 10
		}, OUTLINE_STYLE));
		return outline;
	}
	if (isLabel$3(element)) return;
	if (is$1(element, "bpmn:Gateway")) {
		outline = create("rect");
		assign(outline.style, {
			"transform-box": "fill-box",
			"transform": "rotate(45deg)",
			"transform-origin": "center"
		});
		attr(outline, assign({
			x: 2,
			y: 2,
			rx: 4,
			width: element.width - 4,
			height: element.height - 4
		}, OUTLINE_STYLE));
	} else if (isAny$1(element, [
		"bpmn:Task",
		"bpmn:SubProcess",
		"bpmn:Group",
		"bpmn:CallActivity"
	])) {
		outline = create("rect");
		attr(outline, assign({
			x: -5,
			y: -5,
			rx: 14,
			width: element.width + 10,
			height: element.height + 10
		}, OUTLINE_STYLE));
	} else if (is$1(element, "bpmn:EndEvent")) {
		outline = create("circle");
		attr(outline, assign({
			cx: element.width / 2,
			cy: element.height / 2,
			r: element.width / 2 + DEFAULT_OFFSET + 1
		}, OUTLINE_STYLE));
	} else if (is$1(element, "bpmn:Event")) {
		outline = create("circle");
		attr(outline, assign({
			cx: element.width / 2,
			cy: element.height / 2,
			r: element.width / 2 + DEFAULT_OFFSET
		}, OUTLINE_STYLE));
	} else if (is$1(element, "bpmn:DataObjectReference") && isStandardSize(element, "bpmn:DataObjectReference")) outline = createPath(DATA_OBJECT_REFERENCE_OUTLINE_PATH, {
		x: -6,
		y: -6
	}, OUTLINE_STYLE);
	else if (is$1(element, "bpmn:DataStoreReference") && isStandardSize(element, "bpmn:DataStoreReference")) outline = createPath(DATA_STORE_REFERENCE_OUTLINE_PATH, {
		x: -6,
		y: -6
	}, OUTLINE_STYLE);
	return outline;
};
OutlineProvider.prototype.updateOutline = function(element, outline) {
	if (isLabel$3(element)) return;
	if (isAny$1(element, ["bpmn:SubProcess", "bpmn:Group"])) {
		attr(outline, {
			width: element.width + 10,
			height: element.height + 10
		});
		return true;
	} else if (isAny$1(element, [
		"bpmn:Event",
		"bpmn:Gateway",
		"bpmn:DataStoreReference",
		"bpmn:DataObjectReference"
	])) return true;
	return false;
};
function isStandardSize(element, type) {
	var standardSize;
	if (type === "bpmn:DataObjectReference") standardSize = DATA_OBJECT_REFERENCE_STANDARD_SIZE;
	else if (type === "bpmn:DataStoreReference") standardSize = DATA_STORE_REFERENCE_STANDARD_SIZE;
	return element.width === standardSize.width && element.height === standardSize.height;
}
// ../../node_modules/bpmn-js/lib/features/outline/index.js
var outline_default = {
	__depends__: [outline_default$1],
	__init__: ["outlineProvider"],
	outlineProvider: ["type", OutlineProvider]
};
// ../../packages/bpmn-modeler/src/kernel/service/surfaceLifecycle.ts
async function initOrTeardown(allocate, applyInitialOptions) {
	const surface = allocate();
	try {
		await applyInitialOptions(surface);
		return surface;
	} catch (error) {
		try {
			surface.destroy();
		} catch {}
		throw error;
	}
}
// ../../packages/bpmn-modeler/src/kernel/domain/surfaceBase.ts
function isBaseConstructor(value) {
	return typeof value === "function" && typeof value.prototype?.importXML === "function";
}
function baseOfLoaded(loaded) {
	return isBaseConstructor(loaded) ? loaded : loaded?.default;
}
function surfaceBaseKind(base) {
	return typeof base.prototype?.createDiagram === "function" ? "modeler" : "viewer";
}
// ../../packages/bpmn-modeler/src/kernel/service/commandStackChanged.ts
function subscribeCommandStackChanged(surface, listener) {
	return subscribe(surface.service("eventBus"), "commandStack.changed", () => {
		listener();
	});
}
// ../../packages/bpmn-modeler/src/kernel/domain/diagramTextVerdict.ts
var STAGE_LINE = {
	notWellFormed: "The editor cannot parse the text",
	nothingToDraw: "The text has no diagram the editor can draw"
};
function rejectedText(stage, upstreamMessage, warnings, cause) {
	return {
		kind: "rejected",
		stage,
		error: unreadableText(`${STAGE_LINE[stage]}: ${upstreamMessage}${formatErrors(warnings)}`, cause)
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/importInternals.ts
var DRY_RUN_SERVICES = [
	"bpmnImporter",
	"eventBus",
	"canvas"
];
var UpstreamShapeError = class extends Error {
	constructor(expected) {
		super(`bpmn-js import internal shape changed: expected ${expected}. Update the kernel's importInternals.ts and its shape test.`);
	}
};
var noop$1 = () => void 0;
function standInDiagram(asked, steps) {
	const roots = new Map();
	const stepOf = new Map();
	const addRoot = (id) => {
		const root = {};
		if (!id) return root;
		if (roots.has(id)) throw new Error(`element <${id}> already exists`);
		roots.set(id, root);
		return root;
	};
	const services = {
		bpmnImporter: { add(semantic, di, parent) {
			const drawn = (element) => {
				if (!di) return element;
				const step = {
					semantic,
					di,
					parent: parent && stepOf.get(parent)
				};
				steps.push(step);
				stepOf.set(element, step);
				return element;
			};
			if (di?.$instanceOf("bpmndi:BPMNPlane")) return drawn(addRoot(semantic.$instanceOf("bpmn:SubProcess") ? `${semantic.id}_plane` : semantic.id));
			if (!parent) throw new Error(`no plane to draw ${semantic.id} on`);
			return drawn({});
		} },
		eventBus: { fire: noop$1 },
		canvas: {
			findRoot: (id) => typeof id === "string" ? roots.get(id) : void 0,
			setRootElement(root) {
				if (!root) throw new Error("rootElement required");
			}
		}
	};
	return { get(name) {
		asked.push(name);
		if (!(name in services)) throw new UpstreamShapeError(`importBpmnDiagram to read only ${DRY_RUN_SERVICES.join(", ")}, not ${name}`);
		return services[name];
	} };
}
function isStructuralRejection(error) {
	return error instanceof Error && Object.getPrototypeOf(error) === Error.prototype;
}
function* laneSetsIn(container) {
	yield* container.laneSets ?? [];
	for (const child of container.flowElements ?? []) yield* laneSetsIn(child);
}
function* flowNodesIn(laneSet) {
	for (const lane of laneSet?.lanes ?? []) {
		yield* lane.flowNodeRef ?? [];
		yield* flowNodesIn(lane.childLaneSet);
	}
}
function laneCountsOf(definitions) {
	const counts = new Map();
	for (const laneSet of (definitions?.rootElements ?? []).flatMap((root) => [...laneSetsIn(root)])) for (const flowNode of flowNodesIn(laneSet)) if (flowNode && !counts.has(flowNode)) counts.set(flowNode, flowNode.lanes?.length ?? 0);
	return counts;
}
function lanesWired(steps) {
	const lanes = new Map();
	for (const { semantic } of steps) {
		const wired = semantic.lanes;
		if (wired?.length) lanes.set(semantic.id, wired.map(({ id }) => id));
	}
	return lanes;
}
function walkFillsOf(definitions) {
	const planes = (definitions?.diagrams ?? []).map((diagram) => diagram.plane).filter((plane) => !!plane && !plane.bpmnElement);
	const laneCounts = laneCountsOf(definitions);
	return () => {
		for (const plane of planes) plane.bpmnElement = void 0;
		for (const [flowNode, count] of laneCounts) if (flowNode.lanes) flowNode.lanes.length = count;
	};
}
async function dryRunImport(definitions, asked = []) {
	const steps = [];
	const undoWalkFills = walkFillsOf(definitions);
	try {
		await importBpmnDiagram(standInDiagram(asked, steps), definitions);
		return {
			kind: "drawable",
			walk: {
				steps,
				lanes: lanesWired(steps)
			}
		};
	} catch (error) {
		if (isStructuralRejection(error)) return {
			kind: "nothingToDraw",
			error,
			warnings: error.warnings ?? []
		};
		return {
			kind: "unchecked",
			error
		};
	} finally {
		undoWalkFills();
	}
}
async function importWithParsedText(moddle, importXML, xml, parsed) {
	const target = moddle;
	const own = Object.getOwnPropertyDescriptor(moddle, "fromXML");
	const parseAgain = target.fromXML;
	let parse = "notAsked";
	const handOver = (text, ...rest) => {
		if (parse === "notAsked" && text === xml) {
			parse = "handedOver";
			return Promise.resolve(parsed);
		}
		if (parse === "notAsked") parse = "rewrittenText";
		return parseAgain.call(moddle, text, ...rest);
	};
	Object.defineProperty(moddle, "fromXML", {
		value: handOver,
		configurable: true,
		writable: true
	});
	let pending;
	try {
		pending = importXML(xml);
	} finally {
		if (own) Object.defineProperty(moddle, "fromXML", own);
		else delete moddle.fromXML;
	}
	return {
		result: await pending,
		parse
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/diagramTextGuard.ts
function warningsOf(value) {
	const warnings = value?.warnings;
	return Array.isArray(warnings) ? warnings : [];
}
function messageOf(error) {
	return error instanceof Error ? error.message : String(error);
}
var KernelDiagramTextGuard = class {
	constructor(moddle, onUnchecked) {
		_defineProperty(this, "moddle", void 0);
		_defineProperty(this, "onUnchecked", void 0);
		this.moddle = moddle;
		this.onUnchecked = onUnchecked;
	}
	async inspect(xml) {
		let parsed;
		try {
			parsed = await this.moddle.fromXML(xml, "bpmn:Definitions");
		} catch (error) {
			return rejectedText("notWellFormed", messageOf(error), warningsOf(error), error);
		}
		const dryRun = await dryRunImport(parsed.rootElement);
		if (dryRun.kind === "nothingToDraw") {
			const warnings = [...warningsOf(parsed), ...dryRun.warnings];
			const cause = Object.assign(dryRun.error, { warnings });
			return rejectedText("nothingToDraw", dryRun.error.message, warnings, cause);
		}
		if (dryRun.kind === "unchecked") this.onUnchecked(dryRun.error);
		else parsed.walk = dryRun.walk;
		return {
			kind: "accepted",
			xml,
			parsed
		};
	}
};
var ignoreUncheckedStructure = () => void 0;
function createDiagramTextGuardModule() {
	function diagramTextGuard(moddle) {
		return new KernelDiagramTextGuard(moddle, ignoreUncheckedStructure);
	}
	diagramTextGuard.$inject = ["moddle"];
	return { [DIAGRAM_TEXT_GUARD]: ["factory", diagramTextGuard] };
}
// ../../packages/bpmn-modeler/src/kernel/service/diagramXml.ts
function createDiagramImport(reportError) {
	const reportOnce = onceEach(reportError);
	const inspect = (importer, xml) => {
		return new KernelDiagramTextGuard(importer.get("moddle"), (error) => reportOnce("unchecked", error)).inspect(xml);
	};
	const importDiagram = async (importer, xml, inspected) => {
		const verdict = inspected ?? await inspect(importer, xml);
		if (verdict.kind === "rejected") throw verdict.error;
		try {
			const { result, parse } = await importWithParsedText(importer.get("moddle"), (text) => importer.importXML(text), verdict.xml, verdict.parsed);
			if (parse === "notAsked") reportOnce("parsedTwice", new UpstreamShapeError("importXML to parse through moddle.fromXML at once"));
			return result;
		} catch (error) {
			throw toImportError(error);
		}
	};
	return Object.assign(importDiagram, { inspect });
}
function onceEach(report) {
	const reported = new Set();
	return (key, error) => {
		if (reported.has(key)) return;
		reported.add(key);
		report(error);
	};
}
function toImportError(error) {
	if (!error.warnings) return error;
	const importError = error;
	return unreadableText(`${importError.message}${formatErrors(importError.warnings)}`, error);
}
async function exportFormattedXml(exporter) {
	const { xml } = await exporter.saveXML({ format: true });
	return xml;
}
async function exportSvg(exporter) {
	const { svg } = await exporter.saveSVG();
	return svg;
}
// ../../packages/bpmn-modeler/src/kernel/domain/minimalWrites.ts
var RENAME_STEPS = ["executed", "reverted"];
function isBareElement(element) {
	return Object.getOwnPropertyNames(element).filter((name) => !name.startsWith("$")).length === 0 && Object.keys(element.$attrs ?? {}).length === 0;
}
function labelAfterRename(step, before, now) {
	if (step === "reverted") return before;
	return before === void 0 && now !== void 0 && isBareElement(now) ? void 0 : now;
}
function semanticParentFor(element, newParent) {
	const current = element.$parent;
	if (!newParent || !current) return newParent;
	return unwrappedContainer(element, newParent) === current ? current : newParent;
}
function unwrappedContainer(element, parent) {
	if (element.$instanceOf("bpmn:Lane")) return parent.$instanceOf("bpmn:Lane") ? parent.childLaneSet : parent.processRef?.laneSets?.[0];
	return element.$instanceOf("bpmn:FlowElement") || element.$instanceOf("bpmn:Artifact") ? parent.processRef : void 0;
}
function withoutUnchangedLanes(updates) {
	return updates.map(({ flowNode, add, remove }) => ({
		flowNode,
		add: add.filter((lane) => !remove.includes(lane)),
		remove: remove.filter((lane) => !add.includes(lane))
	})).filter(({ add, remove }) => add.length > 0 || remove.length > 0);
}
// ../../packages/bpmn-modeler/src/kernel/domain/diOrder.ts
function diOrderOnExport(remembered, plane) {
	const known = new Set(remembered);
	const origin = (di) => rememberedOrigin(di, known, plane);
	const kept = withNewDi(remembered, plane, origin);
	return {
		remembered: kept,
		written: repaired(kept, plane, origin)
	};
}
function rememberedOrigin(di, known, plane) {
	const visited = new Set();
	for (let at = di; at !== void 0 && !visited.has(at); at = plane.replaced(at)) {
		if (known.has(at)) return at;
		visited.add(at);
	}
}
var FIRST = Symbol("first");
function withNewDi(remembered, plane, origin) {
	const known = new Set(remembered);
	const following = new Map();
	plane.canvasOrder.forEach((di, index) => {
		if (known.has(di)) return;
		const anchor = origin(di) ?? (index === 0 ? FIRST : plane.canvasOrder[index - 1]);
		following.set(anchor, [...following.get(anchor) ?? [], di]);
	});
	const order = [];
	const appendFrom = (anchor) => {
		const pending = [...following.get(anchor) ?? []].reverse();
		for (let next = pending.pop(); next !== void 0; next = pending.pop()) {
			order.push(next);
			pending.push(...following.get(next) ?? []);
		}
	};
	appendFrom(FIRST);
	for (const di of remembered) {
		order.push(di);
		appendFrom(di);
	}
	return order;
}
function comparePlaces(a, b) {
	for (let index = 0; index < Math.min(a.length, b.length); index++) if (a[index] !== b[index]) return a[index] - b[index];
	return a.length - b.length;
}
function repaired(kept, plane, origin) {
	const index = new Map(kept.map((di, at) => [di, at]));
	const onCanvas = new Set(plane.canvasOrder);
	const followedOnOpen = (di, before) => {
		const fileDi = origin(di);
		const fileBefore = origin(before);
		return fileDi !== void 0 && fileBefore !== void 0 && plane.followedOnOpen(fileDi).includes(fileBefore);
	};
	const places = new Map();
	const placeOf = (di) => {
		const known = places.get(di);
		if (known) return known;
		const own = [index.get(di)];
		const latest = plane.mustFollow(di).filter((before) => onCanvas.has(before) && !followedOnOpen(di, before)).map(placeOf).sort(comparePlaces).pop();
		const place = latest !== void 0 && comparePlaces(own, latest) < 0 ? [...latest, own[0]] : own;
		places.set(di, place);
		return place;
	};
	return [...plane.canvasOrder].sort((a, b) => comparePlaces(placeOf(a), placeOf(b)));
}
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/diOrderingInternals.ts
var DI_ORDERING_SERVICE = "bpmnDiOrdering";
var SHAPE_REPLACED = "commandStack.shape.replace.postExecuted";
var isObject$2 = (value) => typeof value === "object" && value !== null;
function replacedShapesOf(context) {
	const shapes = context;
	return isObject$2(shapes?.oldShape) && isObject$2(shapes.newShape) ? {
		oldShape: shapes.oldShape,
		newShape: shapes.newShape
	} : void 0;
}
// ../../packages/bpmn-modeler/src/kernel/service/diOrder.ts
var DEFAULT_PRIORITY$1 = 1e3;
var ORDER_ON_SAVE = 2e3;
var PLANE_ELEMENT = "planeElement";
var diOf = (element) => getDi(element);
function elementsByDi(root) {
	const elements = selfAndAllChildren([root], false).filter((element) => element !== root && !element.labelTarget);
	return new Map(elements.map((element) => [diOf(element), element]));
}
var containerAndHostDi = ({ parent, host }) => [parent, host].filter((element) => element !== void 0).map(diOf);
var FileDiOrdering = class {
	constructor(eventBus, canvas) {
		_defineProperty(this, "canvas", void 0);
		_defineProperty(this, "remembered", new WeakMap());
		_defineProperty(this, "replaced", new WeakMap());
		_defineProperty(this, "followedOnOpen", new WeakMap());
		this.canvas = canvas;
		eventBus.on("import.done", DEFAULT_PRIORITY$1, () => this.rememberFileOrder());
		eventBus.on(SHAPE_REPLACED, DEFAULT_PRIORITY$1, ({ context }) => {
			const shapes = replacedShapesOf(context);
			if (shapes) this.replaced.set(diOf(shapes.newShape), diOf(shapes.oldShape));
		});
		eventBus.on("saveXML.start", ORDER_ON_SAVE, () => this.order());
	}
	rememberFileOrder() {
		for (const root of this.canvas.getRootElements()) {
			const plane = diOf(root);
			this.remembered.set(plane, [...plane.get(PLANE_ELEMENT)]);
			for (const [di, element] of elementsByDi(root)) this.followedOnOpen.set(di, containerAndHostDi(element));
		}
	}
	order() {
		for (const root of this.canvas.getRootElements()) {
			const plane = diOf(root);
			const elementOf = elementsByDi(root);
			const { remembered, written } = diOrderOnExport(this.remembered.get(plane) ?? [], {
				canvasOrder: [...elementOf.keys()],
				mustFollow: (di) => containerAndHostDi(elementOf.get(di)),
				replaced: (di) => this.replaced.get(di),
				followedOnOpen: (di) => this.followedOnOpen.get(di) ?? []
			});
			this.remembered.set(plane, remembered);
			plane.set(PLANE_ELEMENT, [...written]);
		}
	}
};
_defineProperty(FileDiOrdering, "$inject", ["eventBus", "canvas"]);
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/bpmnUpdaterInternals.ts
var LABEL_ORIGINS = "labelOrigins";
var PlaceKeepingBpmnUpdater = class extends BpmnUpdater {
	constructor(...services) {
		const [eventBus, bpmnFactory, connectionDocking, labelBounds] = services;
		super(eventBus, bpmnFactory, connectionDocking);
		_defineProperty(this, "labelBounds", void 0);
		this.labelBounds = labelBounds;
	}
	updateBounds(shape) {
		const write = () => super.updateBounds(shape);
		if (shape.type === "label") this.labelBounds.settle(shape, write);
		else write();
	}
	updateSemanticParent(businessObject, newParent, visualParent) {
		super.updateSemanticParent(businessObject, semanticParentFor(businessObject, newParent), visualParent);
	}
};
_defineProperty(PlaceKeepingBpmnUpdater, "$inject", [...BpmnUpdater.$inject, LABEL_ORIGINS]);
function isLaneRefUpdate(value) {
	const update = value;
	return typeof update === "object" && update !== null && "flowNode" in update && Array.isArray(update.add) && Array.isArray(update.remove);
}
function laneRefUpdatesOf(flowNodeShapes, laneShapes) {
	const compute = UpdateFlowNodeRefsHandler.prototype._computeUpdates;
	if (typeof compute !== "function") return;
	const updates = compute.call(UpdateFlowNodeRefsHandler.prototype, flowNodeShapes, laneShapes);
	return Array.isArray(updates) && updates.every(isLaneRefUpdate) ? updates : void 0;
}
function labelReachedBy(context) {
	const element = context.shape ?? context.connection ?? context.element;
	const label = element?.type === "label" ? element : element?.label;
	if (!label) return void 0;
	const { labelTarget } = label;
	return {
		label,
		target: labelTarget ?? context.labelTarget
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/labelOrigins.ts
var DEFAULT_PRIORITY = 1e3;
var pointsOf$1 = ({ waypoints, x, y, width, height }) => waypoints ? waypoints.map((point) => [point.x, point.y]) : [
	x,
	y,
	width,
	height
];
var placeOf = (label, target) => JSON.stringify([pointsOf$1(label), pointsOf$1(target)]);
var labelDiOf = (label) => getDi(label);
function clearBounds(di, hadLabel) {
	if (!di.label) return;
	delete di.label.bounds;
	if (!hadLabel && isBareElement(di.label)) di.set("label", void 0);
}
var LabelOrigins = class {
	constructor(eventBus) {
		_defineProperty(this, "origins", new WeakMap());
		_defineProperty(this, "written", new WeakSet());
		_defineProperty(this, "reached", new Set());
		_defineProperty(this, "unlabelled", new WeakMap());
		eventBus.on("commandStack.execute", DEFAULT_PRIORITY, ({ context }) => {
			const found = context && labelReachedBy(context);
			if (found) this.reach(found.label, found.target);
		});
		eventBus.on("commandStack.label.create.execute", DEFAULT_PRIORITY, ({ context }) => {
			const di = labelDiOf(labelReachedBy(context).label);
			if (di.label?.bounds) return;
			this.unlabelled.set(context, {
				di,
				hadLabel: di.label !== void 0
			});
		});
		eventBus.on("commandStack.label.create.reverted", DEFAULT_PRIORITY, ({ context }) => {
			const found = this.unlabelled.get(context);
			if (found) clearBounds(found.di, found.hadLabel);
		});
		eventBus.on("commandStack.changed", DEFAULT_PRIORITY, () => this.reached.clear());
	}
	reach(label, target) {
		if (this.reached.has(label)) return;
		this.reached.add(label);
		if (!target || !label.parent) return;
		const di = labelDiOf(label);
		if (di.label?.bounds) return;
		this.origins.set(label, {
			place: placeOf(label, target),
			hadLabel: di.label !== void 0
		});
	}
	settle(label, write) {
		if (this.release(label)) return;
		const bare = this.origins.has(label) && !labelDiOf(label).label?.bounds;
		write();
		const bounds = labelDiOf(label).label?.bounds;
		if (bare && bounds) this.written.add(bounds);
	}
	release(label) {
		const origin = this.origins.get(label);
		if (!origin || !label.labelTarget) return false;
		if (placeOf(label, label.labelTarget) !== origin.place) return false;
		const di = labelDiOf(label);
		const bounds = di.label?.bounds;
		if (bounds && !this.written.has(bounds)) return false;
		clearBounds(di, origin.hadLabel);
		return true;
	}
};
_defineProperty(LabelOrigins, "$inject", ["eventBus"]);
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/labelPropertyInternals.ts
var NAMED = [
	"bpmn:FlowElement",
	"bpmn:Participant",
	"bpmn:Lane",
	"bpmn:SequenceFlow",
	"bpmn:MessageFlow",
	"bpmn:DataInput",
	"bpmn:DataOutput"
];
function labelTextOf(businessObject) {
	const isA = (type) => is$1(businessObject, type);
	const holder = isA("bpmn:Group") ? businessObject.categoryValueRef : businessObject;
	const key = NAMED.some(isA) ? "name" : isA("bpmn:TextAnnotation") ? "text" : isA("bpmn:Group") ? "value" : void 0;
	return holder && key ? {
		holder,
		key
	} : void 0;
}
function labelPropertyOf(businessObject) {
	const { holder, key } = labelTextOf(businessObject) ?? {};
	return key && typeof holder?.id === "string" ? {
		owner: holder.id,
		key
	} : void 0;
}
// ../../libs/bpmn-diff/src/moddle/domain/moddleElement.ts
function isType(element, type) {
	return element.$type === type || element.$instanceOf?.(type) === true;
}
function isModdleElement(value) {
	return Boolean(value && typeof value === "object" && "$type" in value && "$descriptor" in value);
}
function moddleElements(value) {
	return Array.isArray(value) ? value.filter(isModdleElement) : [];
}
function idOf(value) {
	return isModdleElement(value) ? value.id : void 0;
}
function idsOf(value) {
	return Array.isArray(value) ? value.map(idOf).filter((id) => id !== void 0) : [];
}
function isNamespaceDeclaration(attributeName) {
	return attributeName === "xmlns" || attributeName.startsWith("xmlns:");
}
// ../../libs/bpmn-diff/src/parse/domain/moddleContainment.ts
function walkContainment(root, visit) {
	const seen = new Set();
	const walk = (element) => {
		if (seen.has(element)) return;
		seen.add(element);
		visit(element);
		for (const property of containmentProperties(element)) {
			const value = element[property];
			if (Array.isArray(value)) {
				for (const child of value) if (isModdleElement(child)) walk(child);
			} else if (isModdleElement(value)) walk(value);
		}
	};
	walk(root);
}
function containmentProperties(element) {
	if (element.$descriptor.isGeneric) return element.$children ? ["$children"] : [];
	return (element.$descriptor.properties ?? []).filter((property) => !property.isVirtual && !property.isReference && !property.isAttr && !property.isAttribute).map((property) => property.name);
}
function* ownAttributeEntries(element) {
	const ownPrefix = element.$descriptor.ns?.prefix;
	for (const property of element.$descriptor.properties ?? []) {
		if (property.isMany || property.isVirtual || !property.isAttr) continue;
		if (!Object.prototype.hasOwnProperty.call(element, property.name)) continue;
		const raw = element[property.name];
		if (raw === property.default) continue;
		const value = isModdleElement(raw) ? raw.id : attributeText(raw);
		if (value === void 0) continue;
		yield {
			property,
			name: (property.ns?.prefix === ownPrefix ? property.ns?.localName : property.ns?.name) ?? property.name,
			value
		};
	}
	for (const [name, value] of Object.entries(element.$attrs ?? {})) if (!isNamespaceDeclaration(name)) yield {
		name,
		value
	};
}
function attributeText(value) {
	return typeof value === "string" || typeof value === "number" || typeof value === "boolean" ? String(value) : void 0;
}
// ../../packages/bpmn-modeler/src/kernel/domain/listPlace.ts
function placeIn(list, member) {
	const index = list.indexOf(member);
	return index < 0 ? void 0 : {
		before: list[index - 1],
		after: list[index + 1],
		index
	};
}
var itself = (list, member) => list.indexOf(member);
var twin = (list, member) => {
	const id = idOf(member);
	return id === void 0 ? -1 : list.findIndex((other) => idOf(other) === id);
};
function indexAt(list, place) {
	if (place.before === void 0) return 0;
	for (const find of [itself, twin]) {
		const before = find(list, place.before);
		if (before >= 0) return before + 1;
		const after = find(list, place.after);
		if (after >= 0) return after;
	}
	return Math.min(place.index, list.length);
}
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/listMembershipInternals.ts
function listsHolding(owner, member) {
	return Object.entries(owner ?? {}).flatMap(([property, value]) => Array.isArray(value) && value.includes(member) ? [{
		owner,
		property,
		member
	}] : []);
}
var contained = (element) => element ? listsHolding(element.$parent, element).map((list) => ({
	...list,
	contained: true
})) : [];
var containerOf = (member) => listsHolding(member.$parent, member)[0]?.owner;
function dataObjectOf({ dataObjectRef }) {
	if (!dataObjectRef || containerOf(dataObjectRef)) return contained(dataObjectRef);
	return [{
		owner: void 0,
		property: "flowElements",
		member: dataObjectRef,
		contained: true
	}];
}
var isElsewhere = ({ owner, member, contained }) => contained === true && containerOf(member) !== owner;
var asContained = (membership) => membership.contained ? {
	...membership,
	owner: containerOf(membership.member)
} : membership;
function giveContainerBack({ owner, property, member }) {
	for (const held of listsHolding(containerOf(member), member)) {
		const list = held.owner[held.property];
		list.splice(list.indexOf(member), 1);
	}
	if (owner) (owner[property] ??= []).push(member);
	member.$parent = owner ?? null;
}
function membershipsOfBusinessObject(element) {
	if (!element) return [];
	const flow = element.$type === "bpmn:SequenceFlow";
	return [
		...contained(element),
		...dataObjectOf(element),
		...contained(element.processRef),
		...flow && element.sourceRef ? [{
			owner: element.sourceRef,
			property: "outgoing",
			member: element
		}] : [],
		...flow && element.targetRef ? [{
			owner: element.targetRef,
			property: "incoming",
			member: element
		}] : []
	];
}
function membershipsOfElement(element) {
	if (!element || element.type === "label") return [];
	return [...[[element.source, "outgoing"], [element.target, "incoming"]].flatMap(([owner, property]) => owner ? [{
		owner,
		property,
		member: element
	}] : []), ...membershipsOfBusinessObject(element.businessObject)];
}
var laneRefs = ({ updates }) => (Array.isArray(updates) ? updates : []).flatMap(({ flowNode, remove }) => remove.map((owner) => ({
	owner,
	property: "flowNodeRef",
	member: flowNode
})));
function categoryValueRefs(context, diagram) {
	return (context.affectedGroupEntries?.length ? diagram.all() : context.affectedFlowElements ?? []).flatMap(({ businessObject }) => {
		const values = businessObject?.categoryValueRef;
		return Array.isArray(values) ? values.map((member) => ({
			owner: businessObject,
			property: "categoryValueRef",
			member
		})) : [];
	});
}
function diagramOf(element, definitions) {
	const businessObject = element?.businessObject;
	if (!definitions || !businessObject || element.type === "label") return [];
	const member = definitions.diagrams?.find(({ plane }) => plane?.bpmnElement === businessObject);
	return member ? [{
		owner: definitions,
		property: "diagrams",
		member
	}] : [];
}
function membershipsAt(command, context, diagram) {
	switch (command) {
		case "canvas.updateRoot": {
			const root = diagram.root();
			return [root, ...root.children ?? []].flatMap(membershipsOfElement);
		}
		case "dataStore.updateContainment": return contained(context.dataStoreBo);
		case "lane.updateRefs": return laneRefs(context);
		case "group.updateRefs": return categoryValueRefs(context, diagram);
		default: return [
			...membershipsOfElement(context.shape ?? context.connection),
			...diagramOf(context.shape, diagram.definitions()),
			...contained(context.categoryValue),
			...contained(context.categoryValue?.$parent)
		];
	}
}
// ../../packages/bpmn-modeler/src/kernel/service/undonePlaces.ts
var AFTER_ALL = 100;
var listOf = ({ owner, property }) => {
	const list = owner?.[property];
	return Array.isArray(list) ? list : void 0;
};
function held(memberships) {
	return memberships.flatMap((membership) => {
		const place = placeIn(listOf(membership) ?? [], membership.member);
		return place || !membership.owner ? [{
			...membership,
			place
		}] : [];
	}).sort((a, b) => (a.place?.index ?? 0) - (b.place?.index ?? 0));
}
var isMoved = (member) => member.place ? listOf(member)?.[member.place.index] !== member.member : isElsewhere(member);
function putBack(member) {
	if (isElsewhere(member)) giveContainerBack(member);
	const list = listOf(member);
	const current = list?.indexOf(member.member) ?? -1;
	if (!list || !member.place || current < 0) return;
	list.splice(current, 1);
	list.splice(indexAt(list, member.place), 0, member.member);
}
var UndonePlaces = class {
	constructor(eventBus, injector) {
		_defineProperty(this, "before", new WeakMap());
		_defineProperty(this, "unmoved", new WeakMap());
		const diagram = {
			root: () => injector.get("canvas").getRootElement(),
			all: () => injector.get("elementRegistry").getAll(),
			definitions: () => injector.get("bpmnjs").getDefinitions()
		};
		eventBus.on("commandStack.execute", AFTER_ALL, ({ command, context }) => {
			this.before.set(context, held(membershipsAt(command, context, diagram)));
		});
		eventBus.on("commandStack.executed", AFTER_ALL, ({ context }) => {
			const members = this.before.get(context) ?? [];
			this.before.set(context, members.filter(isMoved));
			this.unmoved.set(context, members.filter((member) => !isMoved(member)));
		});
		eventBus.on("commandStack.revert", AFTER_ALL, ({ context }) => {
			this.unmoved.set(context, held((this.unmoved.get(context) ?? []).map(asContained)));
		});
		eventBus.on("commandStack.reverted", AFTER_ALL, ({ context }) => {
			(this.before.get(context) ?? []).forEach(putBack);
			(this.unmoved.get(context) ?? []).forEach(putBack);
		});
	}
};
_defineProperty(UndonePlaces, "$inject", ["eventBus", "injector"]);
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/undoneReferenceInternals.ts
var newSourceOf = (context) => context.newSource?.businessObject;
var TARGET_PROPERTY_COMMANDS = [
	"connection.create",
	"connection.delete",
	"connection.move",
	"connection.reconnect"
];
var PLACEHOLDER_NAME = "__targetRef_placeholder";
var associationOf = ({ connection }) => is$1(connection?.businessObject, "bpmn:DataInputAssociation") ? connection.businessObject : void 0;
var placeholderOf = (owner) => owner.properties?.find(({ name }) => name === PLACEHOLDER_NAME);
function associationTargetsOf(context) {
	const association = associationOf(context);
	if (!association) return void 0;
	const { connection, newTarget } = context;
	const owners = new Set([connection.target, newTarget].flatMap((end) => end ? [end.businessObject] : []));
	return {
		targetRef: association.targetRef,
		placeholders: [...owners].map((owner) => {
			const property = placeholderOf(owner);
			return {
				owner,
				property,
				place: property && placeIn(owner.properties, property)
			};
		})
	};
}
function giveTargetsBack(context, wanted) {
	const association = associationOf(context);
	association.targetRef = wanted.targetRef;
	for (const { owner, property, place } of wanted.placeholders) {
		const made = placeholderOf(owner);
		if (made === property) continue;
		const properties = owner.properties ??= [];
		if (made) properties.splice(properties.indexOf(made), 1);
		if (property && place) properties.splice(indexAt(properties, place), 0, property);
	}
}
function detachedPlaneOf(context) {
	return context.oldShape && context.oldRoot ? [context.oldShape, context.oldRoot] : void 0;
}
function dataStorePlaneOf(context) {
	if (!is$1(context.shape?.businessObject, "bpmn:DataStoreReference")) return void 0;
	const di = getDi(context.shape);
	return di.$parent ? {
		di,
		plane: di.$parent
	} : void 0;
}
function labelledGroupOf({ labelTarget }) {
	const target = labelTarget?.businessObject;
	return is$1(target, "bpmn:Group") ? target : void 0;
}
// ../../packages/bpmn-modeler/src/kernel/service/undoneReferences.ts
var AFTER_BPMN_JS$1 = 500;
var BEFORE_BPMN_JS = 1500;
var UndoneReferences = class {
	constructor(eventBus, injector) {
		_defineProperty(this, "eventBus", void 0);
		_defineProperty(this, "injector", void 0);
		this.eventBus = eventBus;
		this.injector = injector;
		this.keepDefaultFlow();
		this.keepTargetProperty();
		this.keepPlane();
		this.keepDataStorePlane();
		this.keepCategoryValue();
	}
	keepDefaultFlow() {
		const defaults = new WeakMap();
		const event = "commandStack.connection.reconnect";
		this.eventBus.on(`${event}.revert`, AFTER_BPMN_JS$1, ({ context }) => {
			defaults.set(context, newSourceOf(context)?.default);
		});
		this.eventBus.on(`${event}.reverted`, AFTER_BPMN_JS$1, ({ context }) => {
			const flow = defaults.get(context);
			if (flow) newSourceOf(context).default = flow;
		});
	}
	keepTargetProperty() {
		const before = new WeakMap();
		const after = new WeakMap();
		for (const command of TARGET_PROPERTY_COMMANDS) {
			const on = (step, listener) => this.eventBus.on(`commandStack.${command}.${step}`, AFTER_BPMN_JS$1, ({ context }) => listener(context));
			const remember = (context, targets) => {
				const found = associationTargetsOf(context);
				if (found) targets.set(context, found);
			};
			on("execute", (context) => remember(context, before));
			on("executed", (context) => {
				const made = after.get(context);
				if (made) giveTargetsBack(context, made);
				else remember(context, after);
			});
			on("reverted", (context) => {
				const found = before.get(context);
				if (found) giveTargetsBack(context, found);
			});
		}
	}
	keepPlane() {
		const planes = new WeakMap();
		this.eventBus.on("commandStack.shape.replace.preExecuted", AFTER_BPMN_JS$1, ({ context }) => {
			const detached = detachedPlaneOf(context);
			if (detached) planes.set(...detached);
		});
		this.eventBus.on("commandStack.shape.delete.executed", AFTER_BPMN_JS$1, ({ context }) => {
			context.newRootElement ??= context.shape && planes.get(context.shape);
		});
	}
	keepDataStorePlane() {
		const planes = new WeakMap();
		for (const command of ["shape.delete", "shape.move"]) {
			const event = `commandStack.${command}`;
			this.eventBus.on(`${event}.execute`, AFTER_BPMN_JS$1, ({ context }) => {
				const found = dataStorePlaneOf(context);
				if (found) planes.set(context, found);
			});
			this.eventBus.on(`${event}.reverted`, AFTER_BPMN_JS$1, ({ context }) => {
				const found = planes.get(context);
				if (found) this.injector.get("bpmnUpdater").updateDiParent(found.di, found.plane);
			});
		}
	}
	keepCategoryValue() {
		const values = new WeakMap();
		const event = "commandStack.label.create";
		this.eventBus.on(`${event}.execute`, BEFORE_BPMN_JS, ({ context }) => {
			values.set(context, labelledGroupOf(context)?.categoryValueRef);
		});
		this.eventBus.on(`${event}.reverted`, AFTER_BPMN_JS$1, ({ context }) => {
			const value = values.get(context);
			if (value) labelledGroupOf(context).categoryValueRef = value;
		});
	}
};
_defineProperty(UndoneReferences, "$inject", ["eventBus", "injector"]);
// ../../packages/bpmn-modeler/src/kernel/service/minimalWrites.ts
var MINIMAL_WRITES = "minimalWrites";
var UNDONE_PLACES = "undonePlaces";
var UNDONE_REFERENCES = "undoneReferences";
var AFTER_BPMN_UPDATER = 500;
var AFTER_BPMN_JS = 400;
function internalLabelDi(element) {
	const di = getDi(element);
	return di?.$instanceOf("bpmndi:BPMNShape") && !isLabelExternal(element) ? di : void 0;
}
var MinimalWrites = class {
	constructor(eventBus) {
		_defineProperty(this, "labelsBefore", new WeakMap());
		eventBus.on("commandStack.element.updateLabel.execute", AFTER_BPMN_UPDATER, ({ context }) => {
			this.labelsBefore.set(context, internalLabelDi(context.element)?.label);
		});
		for (const step of RENAME_STEPS) eventBus.on(`commandStack.element.updateLabel.${step}`, AFTER_BPMN_UPDATER, ({ context }) => {
			this.settleLabel(step, context);
		});
		this.keepAbsent(eventBus, "element.updateLabel", ({ element }) => labelTextOf(element.businessObject));
		this.keepAbsent(eventBus, "shape.toggleCollapse", ({ shape }) => ({
			holder: getDi(shape),
			key: "isExpanded"
		}));
		eventBus.on("commandStack.lane.updateRefs.execute", AFTER_BPMN_UPDATER, ({ context }) => {
			if (context.updates) return;
			const updates = laneRefUpdatesOf(context.flowNodeShapes, context.laneShapes);
			if (updates) context.updates = withoutUnchangedLanes(updates);
		});
	}
	keepAbsent(eventBus, command, propertyOf) {
		const absent = new WeakMap();
		eventBus.on(`commandStack.${command}.execute`, AFTER_BPMN_JS, ({ context }) => {
			const property = propertyOf(context);
			const isAbsent = (property?.holder[property.key] ?? void 0) === void 0;
			absent.set(context, isAbsent ? property : void 0);
		});
		eventBus.on(`commandStack.${command}.reverted`, AFTER_BPMN_JS, ({ context }) => {
			const property = absent.get(context);
			if (property) delete property.holder[property.key];
		});
	}
	settleLabel(step, context) {
		const di = internalLabelDi(context.element);
		if (!di || !this.labelsBefore.has(context)) return;
		const label = labelAfterRename(step, this.labelsBefore.get(context), di.label);
		if (label !== di.label) di.set("label", label);
	}
};
_defineProperty(MinimalWrites, "$inject", ["eventBus"]);
function createMinimalWritesModule() {
	return {
		__init__: [
			MINIMAL_WRITES,
			UNDONE_REFERENCES,
			UNDONE_PLACES
		],
		[MINIMAL_WRITES]: ["type", MinimalWrites],
		[LABEL_ORIGINS]: ["type", LabelOrigins],
		[UNDONE_REFERENCES]: ["type", UndoneReferences],
		[UNDONE_PLACES]: ["type", UndonePlaces],
		bpmnUpdater: ["type", PlaceKeepingBpmnUpdater],
		[DI_ORDERING_SERVICE]: ["type", FileDiOrdering]
	};
}
// ../../packages/bpmn-modeler/src/kernel/domain/heldInputAcrossPatch.ts
var HOLDS_NOTHING = {
	kind: "elements",
	ids: [],
	remembered: []
};
var HOLDS_UNKNOWN = { kind: "unknown" };
function holdsElements(ids, remembered = []) {
	return {
		kind: "elements",
		ids,
		remembered
	};
}
function holdsHeldPropertiesOf(ids) {
	return {
		kind: "heldProperties",
		ids
	};
}
function patchSparesHeldInput(touched, held) {
	return held.every((input) => {
		if (input.kind === "unknown") return false;
		if (input.kind === "heldProperties") return !input.ids.some((id) => touched.holdingIds.has(id));
		return !input.ids.some((id) => touched.ids.has(id)) && !input.remembered.some((element) => touched.drops(element));
	});
}
// ../../packages/bpmn-modeler/src/kernel/domain/importOutcome.ts
function restoresInputAfter(outcome) {
	return outcome === "imported";
}
function restoresViewAfter(outcome, cleared) {
	return outcome === "imported" || cleared;
}
// ../../packages/bpmn-modeler/src/kernel/domain/namedElements.ts
var isObject$1 = (value) => typeof value === "object" && value !== null;
var isDiagramElement = (value) => isObject$1(value) && typeof value.id === "string" && "businessObject" in value;
var isModelElement = (value) => typeof value.$type === "string";
var isPlain = (value) => [Object.prototype, null].includes(Object.getPrototypeOf(value));
var DEPTH = 6;
function* namedIn(value, depth = 0, seen = new Set()) {
	if (!isObject$1(value) || seen.has(value) || depth > DEPTH) return;
	seen.add(value);
	if (isDiagramElement(value) || isModelElement(value)) yield value;
	else if (Array.isArray(value) || isPlain(value)) for (const child of Object.values(value)) yield* namedIn(child, depth + 1, seen);
}
// ../../packages/bpmn-modeler/src/kernel/service/heldDrag.ts
function elementOf(value) {
	return value;
}
function lost(elementId) {
	return {
		elementId,
		reason: "gone"
	};
}
function changed(elementId) {
	return {
		elementId,
		reason: "changed"
	};
}
function onLiveElement(held, restart) {
	return (diagram, start) => {
		const element = diagram.element(held.id);
		if (!element) return lost(held.id);
		const refused = restart(element, diagram, start);
		if (refused) return refused;
		return diagram.dragRuns() ? void 0 : changed(held.id);
	};
}
function onLiveConnection(held, waypointsAtPress, restart) {
	const pressedCount = (waypointsAtPress ?? held.waypoints ?? []).length;
	return onLiveElement(held, (connection, diagram, start) => {
		if (!waypointGrabCarries(pressedCount, connection.waypoints?.length ?? 0)) return changed(held.id);
		restart(connection, diagram, start);
	});
}
var RESTARTS = {
	"shape.move": (_context, _pointer, held) => onLiveElement(elementOf(held), (shape, diagram, start) => {
		Object.defineProperty(start, "target", { value: diagram.graphics(shape) });
		diagram.tool("move").start(start, shape, false);
	}),
	"connect": ({ data }, _pointer, held) => {
		const before = elementOf(held);
		const connectionStart = data.context?.connectionStart;
		return onLiveElement(before, (source, diagram, start) => {
			diagram.tool("connect").start(start, source, followShape(connectionStart, before, source), false);
		});
	},
	"resize": ({ data }, _pointer, held) => onLiveElement(elementOf(held), (shape, diagram, start) => {
		diagram.tool("resize").activate(start, shape, data.context?.direction);
	}),
	"bendpoint.move": ({ data }, _pointer, held) => {
		const index = data.context?.bendpointIndex;
		return onLiveConnection(elementOf(held), data.context?.waypoints, (flow, diagram, start) => {
			diagram.tool("bendpointMove").start(start, flow, index, Boolean(data.context?.insert));
		});
	},
	"connectionSegment.move": ({ data }, _pointer, held) => {
		const index = data.context?.segmentEndIndex;
		return onLiveConnection(elementOf(held), data.context?.originalWaypoints, (flow, diagram, start) => {
			diagram.tool("connectionSegmentMove").start(start, flow, index);
		});
	},
	"spaceTool": () => (diagram, start) => {
		diagram.tool("spaceTool").activateMakeSpace(start);
	},
	"create": ({ data }, pointer, source) => {
		const createWith = (live) => (diagram, start) => {
			diagram.tool("create").start(pointer ?? start, data.context?.elements, {
				hints: data.context?.hints,
				source: live
			});
		};
		if (!source) return createWith(void 0);
		return onLiveElement(source, (live, diagram, start) => createWith(live)(diagram, start));
	},
	"global-connect": (_context, pointer) => (diagram, start) => {
		diagram.tool("globalConnect").start(pointer ?? start, false);
	}
};
function pointerOf(event) {
	return event instanceof MouseEvent ? event : void 0;
}
function holdDrag(context, selectedIds) {
	const pointer = pointerOf(context.payload.originalEvent);
	const held = heldElementOf(context.prefix, context.data);
	return {
		prefix: context.prefix,
		elementId: held?.id,
		active: Boolean(context.active),
		localStart: context.localStart,
		pointer,
		selectedIds,
		restart: RESTARTS[context.prefix](context, pointer, held)
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/gestureCarry.ts
var NOTHING$3 = {};
function diagramIdOf(element) {
	const { id, businessObject } = element;
	return typeof businessObject?.id === "string" ? businessObject.id : id;
}
var GestureCarry = class {
	constructor(services) {
		_defineProperty(this, "services", void 0);
		this.services = services;
	}
	holdsExistingElements() {
		const context = this.dragging()?.context();
		return context ? holdsExistingElements({
			prefix: context.prefix,
			hasSource: Boolean(context.data.context?.source)
		}) : false;
	}
	heldElements() {
		const context = this.dragging()?.context();
		if (!context) return HOLDS_NOTHING;
		const { prefix, payload, data } = context;
		const held = elementsHeldByDrag(prefix, data);
		const remembered = [...namedIn({
			payload,
			data
		})].filter(isDiagramElement);
		return held ? holdsElements(held.map(diagramIdOf), remembered) : HOLDS_UNKNOWN;
	}
	capture() {
		const dragging = this.dragging();
		const context = dragging?.context();
		if (!dragging || !context) return NOTHING$3;
		const decision = dragAcrossImport(context.prefix);
		if (decision.kind === "keep") return NOTHING$3;
		if (decision.kind === "end") {
			dragging.cancel(false);
			return context.active ? { resume: (outcome) => [{
				kind: "gesture",
				drag: context.prefix,
				reason: restoresInputAfter(outcome) ? "unknownDrag" : "failed"
			}] } : NOTHING$3;
		}
		const held = holdDrag({
			...context,
			prefix: decision.prefix
		}, this.selectedIds(context));
		dragging.cancel(false);
		return { resume: (outcome) => {
			const lost = this.resume(held, outcome);
			return held.active ? lost : [];
		} };
	}
	resume(held, outcome) {
		const dragging = this.dragging();
		if (!dragging) return [];
		if (!restoresInputAfter(outcome)) return [{
			kind: "gesture",
			drag: held.prefix,
			elementId: held.elementId,
			reason: "failed"
		}];
		const diagram = this.liveDiagram(dragging);
		this.services.selection.selectElementsByIds([...held.selectedIds]);
		try {
			const lost = held.restart(diagram, this.pressAt(held.localStart));
			if (lost) return [{
				kind: "gesture",
				drag: held.prefix,
				...lost
			}];
			if (held.active && held.pointer && dragging.context()) dragging.move(held.pointer, true);
		} catch (error) {
			dragging.cancel(false);
			throw error;
		}
		return [];
	}
	selectedIds(context) {
		return context.active ? (context.payload.previousSelection ?? []).map(({ id }) => id) : this.services.selection.getSelectedElementIds();
	}
	pressAt(localStart) {
		const canvas = this.service("canvas");
		const viewbox = canvas.viewbox();
		const box = canvas.getContainer().getBoundingClientRect();
		return new MouseEvent("mousedown", {
			clientX: box.left + (localStart.x - viewbox.x) * viewbox.scale,
			clientY: box.top + (localStart.y - viewbox.y) * viewbox.scale,
			button: 0,
			buttons: 1
		});
	}
	liveDiagram(dragging) {
		const registry = this.service("elementRegistry");
		const canvas = this.service("canvas");
		return {
			element: (id) => registry.get(id),
			graphics: (element) => canvas.getGraphics(element),
			tool: (name) => this.service(name),
			dragRuns: () => dragging.context() !== null
		};
	}
	dragging() {
		return this.services.liveService("dragging");
	}
	service(name) {
		const service = this.services.liveService(name);
		if (service === void 0) throw new Error(`a carried drag needs the ${name} service`);
		return service;
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/importCarry.ts
var NOTHING_CARRIED = {
	resumes: [],
	namesBefore: new Map()
};
var CAPTURE_PRIORITY = 2e3;
var ImportCarry = class {
	constructor(participants, reporter, names) {
		_defineProperty(this, "participants", void 0);
		_defineProperty(this, "reporter", void 0);
		_defineProperty(this, "names", void 0);
		_defineProperty(this, "carried", NOTHING_CARRIED);
		this.participants = participants;
		this.reporter = reporter;
		this.names = names;
	}
	listen(store, eventBus) {
		const capture = () => this.captureAll();
		eventBus.on("diagram.clear", CAPTURE_PRIORITY, capture);
		store.add(() => eventBus.off("diagram.clear", capture));
	}
	async carryAcross(reimport) {
		this.carried = NOTHING_CARRIED;
		let outcome = "failed";
		try {
			const result = await reimport();
			outcome = "imported";
			return result;
		} finally {
			this.resumeAll(outcome);
		}
	}
	async discardAcross(reimport) {
		try {
			return await reimport();
		} finally {
			this.carried = NOTHING_CARRIED;
		}
	}
	heldInput() {
		return this.participants.map((participant) => {
			try {
				return participant.heldElements?.() ?? HOLDS_NOTHING;
			} catch (error) {
				this.reporter.reportError(error);
				return HOLDS_UNKNOWN;
			}
		});
	}
	endHeldInput() {
		this.captureAll((participant) => !participant.keptWhileLocked);
		this.resumeAll("failed");
	}
	captureAll(captures = () => true) {
		this.carried = NOTHING_CARRIED;
		const namesBefore = this.namesBeforeClear();
		const resumes = [];
		for (const participant of this.participants.filter(captures)) try {
			const captured = participant.capture();
			if (captured.resume) resumes.push(captured.resume.bind(captured));
		} catch (error) {
			this.reporter.reportError(error);
		}
		if (resumes.length > 0) this.carried = {
			resumes,
			namesBefore
		};
	}
	namesBeforeClear() {
		try {
			return this.names.snapshot();
		} catch (error) {
			this.reporter.reportError(error);
			return NOTHING_CARRIED.namesBefore;
		}
	}
	resumeAll(outcome) {
		const { resumes, namesBefore } = this.carried;
		this.carried = NOTHING_CARRIED;
		for (const resume of resumes) try {
			const losses = resume(outcome);
			if (losses instanceof Promise) losses.then((later) => this.report(later, namesBefore), (error) => this.reporter.reportError(error));
			else this.report(losses, namesBefore);
		} catch (error) {
			this.reporter.reportError(error);
		}
	}
	report(losses, namesBefore) {
		for (const loss of losses) {
			const id = loss.elementId;
			const names = id === void 0 ? {} : {
				before: namesBefore.get(id),
				after: this.names.nameOf(id)
			};
			this.reporter.reportLostEdit(lostInputReport(loss, names));
		}
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/commandStackInternals.ts
function shapeChanged$2(expected) {
	return new Error(`diagram-js CommandStack internal shape changed: expected ${expected}. Update the kernel's commandStackInternals.ts and its shape test.`);
}
function currentExecution(commandStack) {
	const execution = commandStack?._currentExecution;
	if (!Array.isArray(execution?.actions)) throw shapeChanged$2("`commandStack._currentExecution.actions` to be an array");
	if (!Array.isArray(execution.dirty)) throw shapeChanged$2("`commandStack._currentExecution.dirty` to be an array");
	return execution;
}
function resetOpenExecution(commandStack) {
	const execution = currentExecution(commandStack);
	if (execution.actions.length === 0) return;
	const command = execution.actions[execution.actions.length - 1].command;
	if (typeof command !== "string") throw shapeChanged$2("each action in `commandStack._currentExecution.actions` to name its command");
	const element = commandContextElement(execution.actions[0].context);
	execution.actions.length = 0;
	execution.dirty.length = 0;
	execution.trigger = null;
	return element ? {
		command,
		element
	} : { command };
}
function stackOf(commandStack) {
	const shape = commandStack;
	if (!Array.isArray(shape?._stack)) throw shapeChanged$2("`commandStack._stack` to be an array");
	const index = shape._stackIdx;
	if (typeof index !== "number" || index < -1 || index >= shape._stack.length) throw shapeChanged$2("`commandStack._stackIdx` to index `_stack`");
	return shape;
}
function stackedActions(commandStack) {
	const stack = stackOf(commandStack);
	return {
		actions: stack._stack.map((action) => {
			if (typeof action.command !== "string" || action.id === void 0) throw shapeChanged$2("each action in `commandStack._stack` to name its command and id");
			return {
				step: action.id,
				command: action.command,
				context: action.context
			};
		}),
		undoable: stack._stackIdx + 1
	};
}
function dropStackedActions(commandStack, oldest, newest) {
	const stack = stackOf(commandStack);
	const undoable = stack._stackIdx + 1;
	if (oldest > undoable || newest > stack._stack.length - undoable) throw new RangeError(`cannot drop ${oldest} undoable and ${newest} redoable actions`);
	stack._stack.length -= newest;
	stack._stack.splice(0, oldest);
	stack._stackIdx -= oldest;
}
// ../../packages/bpmn-modeler/src/kernel/service/commandStackRecovery.ts
function reasonOf(error) {
	return error instanceof Error ? error.message : String(error);
}
function recoverFromFailedCommands(commandStack, reporter) {
	let depth = 0;
	for (const call of COMMAND_STACK_CALLS) {
		const run = commandStack[call].bind(commandStack);
		commandStack[call] = (...args) => {
			depth++;
			try {
				return run(...args);
			} catch (error) {
				if (depth === 1) stop(commandStack, call, error, reporter);
				throw error;
			} finally {
				depth--;
			}
		};
	}
}
function stop(commandStack, call, error, reporter) {
	try {
		const aborted = resetOpenExecution(commandStack);
		if (aborted) reporter.reportLostEdit(stoppedCommandReport({
			call,
			command: aborted.command,
			reason: reasonOf(error)
		}, lostElementOf(aborted.element, shownNameOf(aborted.element))));
	} catch (shapeError) {
		reporter.reportError(shapeError);
	}
}
// ../../packages/bpmn-modeler/src/kernel/domain/surfaceMode.ts
var MODE_ATTRIBUTE = "data-bpmn-mode";
function normalizeMode(mode) {
	return mode === void 0 ? "implement" : parseEditableMode(mode);
}
function surfaceModeChange(current, requested) {
	return requested === current ? { kind: "unchanged" } : {
		kind: "changed",
		mode: requested
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/surfaceMode.ts
var KernelSurfaceMode = class {
	constructor(eventBus, mode) {
		_defineProperty(this, "eventBus", void 0);
		_defineProperty(this, "mode", void 0);
		this.eventBus = eventBus;
		this.mode = mode;
	}
	get() {
		return this.mode;
	}
	set(requested) {
		const change = surfaceModeChange(this.mode, requested);
		if (change.kind === "unchanged") return false;
		this.mode = change.mode;
		const event = { mode: change.mode };
		this.eventBus.fire(SURFACE_MODE_CHANGED, event);
		return true;
	}
};
function createSurfaceModeModule(initial) {
	function surfaceMode(eventBus) {
		return new KernelSurfaceMode(eventBus, initial);
	}
	surfaceMode.$inject = ["eventBus"];
	return { [SURFACE_MODE_SERVICE]: ["factory", surfaceMode] };
}
var HOST_CALLBACK_PRIORITY = 250;
function subscribeModeChanged(eventBus, listener) {
	const notify = (event) => {
		listener(event.mode);
	};
	eventBus.on(SURFACE_MODE_CHANGED, HOST_CALLBACK_PRIORITY, notify);
	return () => eventBus.off(SURFACE_MODE_CHANGED, notify);
}
function markModeRoots(store, roots, mode) {
	for (const root of roots) root.setAttribute(MODE_ATTRIBUTE, mode);
	store.add(() => {
		for (const root of roots) root.removeAttribute(MODE_ATTRIBUTE);
	});
}
var ROOT_ATTRIBUTE_PRIORITY = 1e3;
function holdModeOnRoots(store, eventBus, roots, mode) {
	markModeRoots(store, roots, mode);
	const follow = (event) => {
		for (const root of roots) root.setAttribute(MODE_ATTRIBUTE, event.mode);
	};
	eventBus.on(SURFACE_MODE_CHANGED, ROOT_ATTRIBUTE_PRIORITY, follow);
	store.add(() => eventBus.off(SURFACE_MODE_CHANGED, follow));
}
// ../../packages/bpmn-modeler/src/kernel/service/instanceWiring.ts
var InstanceWiring = class {
	constructor(core, carry, reporter, options) {
		_defineProperty(this, "core", void 0);
		_defineProperty(this, "carry", void 0);
		_defineProperty(this, "reporter", void 0);
		_defineProperty(this, "options", void 0);
		this.core = core;
		this.carry = carry;
		this.reporter = reporter;
		this.options = options;
	}
	wire(store, mode) {
		const eventBus = this.core.service("eventBus");
		this.carry.listen(store, eventBus);
		const commandStack = this.core.optionalService("commandStack");
		if (commandStack) recoverFromFailedCommands(commandStack, this.reporter);
		if (mode !== void 0) this.holdMode(store, eventBus, mode);
		this.core.setTheme(store, this.options.theme ?? "automatic");
		this.core.setContrast(store, this.options.contrast ?? "normal");
	}
	holdMode(store, eventBus, mode) {
		holdModeOnRoots(store, eventBus, this.core.roots, mode);
		const onModeChanged = this.options.onModeChanged;
		if (onModeChanged) store.add(subscribeModeChanged(eventBus, onModeChanged));
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/labelEditorText.ts
function offsetIn(content, node, offset) {
	const prefix = document.createRange();
	prefix.selectNodeContents(content);
	prefix.setEnd(node, offset);
	return prefix.toString().length;
}
function positionAt(content, offset) {
	const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
	let remaining = offset;
	let last;
	for (let node = walker.nextNode(); node; node = walker.nextNode()) {
		if (remaining <= node.length) return {
			node,
			offset: remaining
		};
		remaining -= node.length;
		last = node;
	}
	return last ? {
		node: last,
		offset: last.length
	} : {
		node: content,
		offset: 0
	};
}
function readTextAndCaret(content) {
	const text = content.innerText;
	const selection = window.getSelection();
	const range = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : void 0;
	if (!range || !content.contains(range.startContainer) || !content.contains(range.endContainer)) return { text };
	return {
		text,
		caret: {
			start: offsetIn(content, range.startContainer, range.startOffset),
			end: offsetIn(content, range.endContainer, range.endOffset)
		}
	};
}
function writeTextAndCaret(content, text, caret) {
	content.innerText = text;
	content.dispatchEvent(new Event("input", { bubbles: true }));
	content.focus();
	const start = positionAt(content, caret.start);
	const end = positionAt(content, caret.end);
	const range = document.createRange();
	range.setStart(start.node, start.offset);
	range.setEnd(end.node, end.offset);
	const selection = window.getSelection();
	selection?.removeAllRanges();
	selection?.addRange(range);
}
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/directEditingInternals.ts
function shapeChanged$1(expected) {
	return new Error(`diagram-js-direct-editing internal shape changed: expected ${expected}. Update the kernel's directEditingInternals.ts and its shape test.`);
}
function readOpenLabelEditor(directEditing) {
	const { _active: active, _textbox: textbox } = directEditing ?? {};
	const element = active?.element;
	if (typeof element?.id !== "string") throw shapeChanged$1("`directEditing._active.element.id` to be a string");
	const startText = active?.context?.text;
	if (typeof startText !== "string") throw shapeChanged$1("`directEditing._active.context.text` to be a string");
	const content = textbox?.content;
	if (!(content instanceof HTMLElement)) throw shapeChanged$1("`directEditing._textbox.content` to be an HTMLElement");
	return {
		element,
		startText,
		content
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/labelEditorCarry.ts
var NOTHING$2 = {};
var LabelEditorCarry = class {
	constructor(services) {
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "keptWhileLocked", true);
		this.services = services;
	}
	heldElements() {
		const directEditing = this.services.liveService("directEditing");
		if (!directEditing?.isActive()) return HOLDS_NOTHING;
		const { element } = readOpenLabelEditor(directEditing);
		const businessObjectId = element.businessObject?.id;
		const selected = this.services.liveService("selection")?.get() ?? [];
		return holdsElements([typeof businessObjectId === "string" ? businessObjectId : element.id], selected);
	}
	capture() {
		const directEditing = this.services.liveService("directEditing");
		if (!directEditing?.isActive()) return NOTHING$2;
		const { element, startText, content } = readOpenLabelEditor(directEditing);
		const businessObjectId = element.businessObject?.id;
		const { text, caret } = readTextAndCaret(content);
		const held = {
			shapeId: element.id,
			elementId: typeof businessObjectId === "string" ? businessObjectId : element.id,
			startText,
			typedText: text,
			caret
		};
		directEditing.cancel();
		return { resume: (outcome) => this.resume(held, outcome) };
	}
	resume(held, outcome) {
		const directEditing = this.services.liveService("directEditing");
		if (!directEditing) return [];
		const decision = labelEditAcrossImport(held, this.reopen(directEditing, held, outcome));
		if (decision.kind === "reopen") {
			writeTextAndCaret(readOpenLabelEditor(directEditing).content, decision.text, decision.caret);
			return [];
		}
		directEditing.cancel();
		this.deselect(held);
		return decision.loss ? [decision.loss] : [];
	}
	reopen(directEditing, held, outcome) {
		if (!restoresInputAfter(outcome)) return { kind: "failed" };
		const registry = this.services.liveService("elementRegistry");
		const element = registry?.get(held.shapeId) ?? registry?.get(held.elementId);
		if (!element || !directEditing.activate(element)) return { kind: "gone" };
		return {
			kind: "found",
			label: readOpenLabelEditor(directEditing).startText
		};
	}
	deselect(held) {
		const { selection } = this.services;
		const selected = selection.getSelectedElementIds();
		const kept = selected.filter((id) => id !== held.shapeId && id !== held.elementId);
		if (kept.length < selected.length) selection.selectElementsByIds(kept);
	}
};
// ../../packages/bpmn-modeler/src/kernel/domain/engineModdle.ts
var ENGINE_FEATURE = {
	c7: "camunda7()",
	c8: "camunda8()"
};
function missingEngineModdle(xml, registeredUris) {
	const engine = detectEngine(xml);
	return engine && !registeredUris.includes(ENGINE_NAMESPACE[engine].uri) ? engine : void 0;
}
function missingEngineModdleWarning(engine) {
	const { prefix, uri } = ENGINE_NAMESPACE[engine];
	return `this model targets ${ENGINE_LABEL[engine]}, but the surface has no "${prefix}" moddle package (${uri}), so it cannot read or edit the model's engine properties; add the ${ENGINE_FEATURE[engine]} feature`;
}
// ../../packages/bpmn-modeler/src/kernel/service/missingEngineModdleReport.ts
var MissingEngineModdleReport = class {
	constructor(services, reporter, enabled) {
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "reporter", void 0);
		_defineProperty(this, "enabled", void 0);
		_defineProperty(this, "reportedEngines", new Set());
		this.services = services;
		this.reporter = reporter;
		this.enabled = enabled;
	}
	check(xml, kind) {
		if (!this.enabled || kind !== "modeler") return;
		const engine = missingEngineModdle(xml, (this.services.optionalService("moddle")?.getPackages() ?? []).map(({ uri }) => uri));
		if (engine && !this.reportedEngines.has(engine)) {
			this.reportedEngines.add(engine);
			this.reporter.warn(missingEngineModdleWarning(engine));
		}
	}
};
var NO_LOSS = [];
function isStillDrawing(reading) {
	return reading?.kind === "waiting" || reading?.kind === "hidden";
}
function reimportedField(reading) {
	switch (reading.kind) {
		case "found":
		case "hidden": return {
			kind: "found",
			text: reading.text
		};
		case "absent": return { kind: "fieldGone" };
		case "moved":
		case "waiting": return { kind: "unreadable" };
	}
}
function delay(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
var PanelInputRestore = class {
	constructor(held, pending, services) {
		_defineProperty(this, "held", void 0);
		_defineProperty(this, "pending", void 0);
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "done", void 0);
		_defineProperty(this, "resolveDone", () => {});
		_defineProperty(this, "rejectDone", () => {});
		_defineProperty(this, "abort", new AbortController());
		_defineProperty(this, "settled", false);
		this.held = held;
		this.pending = pending;
		this.services = services;
		this.done = new Promise((resolve, reject) => {
			this.resolveDone = resolve;
			this.rejectDone = reject;
		});
	}
	start() {
		this.pending.holdBack(this);
		this.waitForField().catch((error) => this.fail(error));
		return this.done;
	}
	finishNow() {
		if (!this.settled) {
			this.abort.abort();
			try {
				this.finishWith(this.read(), true);
			} catch (error) {
				this.fail(error);
			}
		}
	}
	takeOver() {
		if (this.settled) return;
		this.abort.abort();
		this.settle(NO_LOSS);
		return this.held;
	}
	async waitForField() {
		for (let tick = 0; tick < 60; tick++) {
			const reading = this.read();
			if (!isStillDrawing(reading)) {
				this.finishWith(reading, false);
				return;
			}
			await delay(16);
			if (this.abort.signal.aborted) return;
		}
		this.finishWith(this.read(), false);
	}
	read() {
		const restore = this.pending.restore();
		if (!restore) return;
		const directEditing = this.services.liveService("directEditing");
		if (this.pending.hasWaitingInput() || directEditing?.isActive()) return { kind: "moved" };
		return restore.readField({
			elementId: this.held.elementId,
			fieldId: this.held.field
		});
	}
	finishWith(reading, now) {
		if (!reading) {
			this.settle(NO_LOSS);
			return;
		}
		const reimported = reimportedField(reading);
		const { input } = this.held;
		if (!input) {
			const focus = panelFocusAcrossImport(this.held.selection, reimported);
			if (focus.kind === "focus") this.putBack(void 0, focus.selection, now);
			else this.settle(NO_LOSS);
			return;
		}
		const decision = panelInputAcrossImport(input, reimported);
		if (decision.kind === "drop") {
			this.settle(decision.loss ? [decision.loss] : NO_LOSS);
			return;
		}
		this.putBack(decision.text, decision.selection, now);
	}
	putBack(text, selection, now) {
		if (this.held.inPopup && !now) this.putBackIntoPopup(text, selection).catch((error) => this.fail(error));
		else this.write(text, selection, false);
	}
	async putBackIntoPopup(text, selection) {
		const target = {
			elementId: this.held.elementId,
			fieldId: this.held.field
		};
		const opened = await this.pending.restore()?.openPopup(target, this.abort.signal) ?? false;
		if (!this.abort.signal.aborted) this.write(text, selection, opened);
	}
	write(text, selection, inPopup) {
		const target = {
			elementId: this.held.elementId,
			fieldId: this.held.field
		};
		const written = this.pending.restore()?.writeField(target, {
			text,
			selection,
			inPopup
		}) ?? false;
		const { input } = this.held;
		const lost = written || text === void 0 || !input ? void 0 : panelInputAcrossImport(input, { kind: "unreadable" });
		this.settle(lost?.kind === "drop" && lost.loss ? [lost.loss] : NO_LOSS);
	}
	settle(losses) {
		if (this.end()) this.resolveDone(losses);
	}
	fail(error) {
		this.abort.abort();
		if (this.end()) this.rejectDone(error);
	}
	end() {
		if (this.settled) return false;
		this.settled = true;
		this.pending.release(this);
		return true;
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/panelInputCarry.ts
function heldInputLoss(held, reimported) {
	const decision = held?.input && panelInputAcrossImport(held.input, reimported);
	return decision?.kind === "drop" && decision.loss ? [decision.loss] : [];
}
var PanelInputCarry = class {
	constructor(pending, services) {
		_defineProperty(this, "pending", void 0);
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "waiting", void 0);
		this.pending = pending;
		this.services = services;
	}
	heldElements() {
		if (!this.pending.hasPending()) return HOLDS_NOTHING;
		const elementId = this.pending.hasWaitingInput() ? this.pending.restore()?.focusedField()?.elementId : void 0;
		return elementId === void 0 ? HOLDS_UNKNOWN : holdsElements([elementId]);
	}
	capture() {
		const focused = this.pending.restore()?.focusedField();
		const dropped = this.pending.cancel();
		const earlier = this.waiting?.takeOver();
		this.waiting = void 0;
		const { held, superseded, others } = heldPanelField(focused, dropped, earlier);
		if (!held && others.length === 0) return {};
		return { resume: (outcome) => this.resume(outcome, held, others, superseded) };
	}
	resume(outcome, held, others, superseded) {
		const restores = restoresInputAfter(outcome);
		const losses = [...others.map((call) => droppedPanelCallLoss(call, outcome)), ...heldInputLoss(superseded, { kind: restores ? "unreadable" : "failed" })];
		if (!held || !this.pending.restore()) return [...losses, ...heldInputLoss(held, { kind: "unreadable" })];
		if (!restores) return [...losses, ...heldInputLoss(held, { kind: "failed" })];
		if (!this.services.liveService("elementRegistry")?.get(held.elementId)) return [...losses, ...heldInputLoss(held, { kind: "gone" })];
		const restore = new PanelInputRestore(held, this.pending, this.services);
		this.waiting = restore;
		return restore.start().then((later) => [...losses, ...later]);
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/pendingPanelInput.ts
var RESTORE_MEMBERS = Object.keys({
	focusedField: true,
	readField: true,
	openPopup: true,
	writeField: true
});
var PendingPanelInput = class {
	constructor(services) {
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "restoring", void 0);
		this.services = services;
	}
	hasPending() {
		const slot = this.slot();
		return !!slot && (this.restoring !== void 0 || slot.hasPending());
	}
	hasWaitingInput() {
		return this.slot()?.hasPending() ?? false;
	}
	flush() {
		const slot = this.slot();
		if (slot) try {
			this.restoring?.finishNow();
		} finally {
			slot.flush();
		}
	}
	cancel() {
		const input = this.slot();
		return typeof input?.cancel === "function" ? input.cancel() : [];
	}
	restore() {
		const slot = this.slot();
		return slot && RESTORE_MEMBERS.every((member) => typeof slot[member] === "function") ? slot : void 0;
	}
	holdBack(input) {
		this.restoring = input;
	}
	release(input) {
		if (this.restoring === input) this.restoring = void 0;
	}
	slot() {
		const input = this.services.liveService(DEBOUNCE_INPUT);
		return typeof input?.hasPending === "function" && typeof input.flush === "function" ? input : void 0;
	}
};
// ../../packages/bpmn-modeler/src/kernel/domain/elementKey.ts
var drawnElementOf = (di) => isModdleElement(di.bpmnElement) ? di.bpmnElement : void 0;
function keyOf(element) {
	if (typeof element.id === "string") return element.id;
	const drawn = drawnElementOf(element);
	return drawn?.id === void 0 ? void 0 : `${element.$type}@${drawn.id}`;
}
var isDiType = (type) => /^(bpmndi|di|dc):/.test(type);
// ../../packages/bpmn-modeler/src/kernel/domain/heldProperties.ts
var isTakenList = (value) => Array.isArray(value);
var IMPORT_READS = new Set([
	"artifacts",
	"attachedToRef",
	"categoryValueRef",
	"childLaneSet",
	"conversationLinks",
	"conversations",
	"dataInputAssociations",
	"dataInputs",
	"dataOutputAssociations",
	"dataOutputs",
	"diagrams",
	"flowElements",
	"flowNodeRef",
	"ioSpecification",
	"lanes",
	"laneSets",
	"messageFlows",
	"participants",
	"processRef",
	"rootElements",
	"sourceRef",
	"targetRef"
]);
var REDRAWING_REFERENCES = new Set([
	"attachedToRef",
	"categoryValueRef",
	"processRef",
	"sourceRef",
	"targetRef"
]);
var STANDING_TYPES = [
	"bpmn:FlowElement",
	"bpmn:RootElement",
	"bpmn:Artifact",
	"bpmn:Participant",
	"bpmn:Lane",
	"bpmn:MessageFlow",
	"bpmn:Definitions"
];
var GENERIC_CONTENT = new Set(["$body", "$children"]);
var ATTRIBUTE = "@";
var localName$1 = (name) => name.slice(name.indexOf(":") + 1);
var HeldProperties = class {
	constructor(twins, replaced) {
		_defineProperty(this, "twins", void 0);
		_defineProperty(this, "replaced", void 0);
		_defineProperty(this, "found", []);
		_defineProperty(this, "touched", new Set());
		_defineProperty(this, "redrawn", new Set());
		this.twins = twins;
		this.replaced = replaced;
	}
	contentOf(key, next) {
		return refusingUntakeable(key, () => this.contentTaken(next));
	}
	compare(key, current, next, listed) {
		if (isDiType(next.$type) || next.$descriptor.isGeneric) return void 0;
		for (const name of propertyNames(current, next)) {
			if (compared$1(name, listed)) continue;
			const property = descriptorOf(current, name);
			const [before, after] = [stored(current, name), stored(next, name)];
			const same = sameValue(before, after);
			if (same && !this.namesReplaced(before)) continue;
			const attribute = name.startsWith(ATTRIBUTE);
			const shown = attribute ? name.slice(1) : name;
			if (!same && IMPORT_READS.has(localName$1(shown))) {
				if (REDRAWING_REFERENCES.has(localName$1(shown))) this.redrawn.add(key);
				else if (property?.isReference || ![before, after].every(noneOrKeyed)) return `${key}.${shown} changes what the import draws`;
			}
			const value = refusingUntakeable(`${key}.${shown}`, () => [this.taken(after, property)]);
			if (typeof value === "string") return value;
			const owners = ownersOf(current);
			const repointed = same && Boolean(property?.isReference);
			this.found.push({
				kind: "property",
				element: current,
				property: shown,
				attribute,
				value: value[0],
				owners,
				repointed,
				keys: repointed ? [] : [...heldKeysOf(current, shown, before, after), ...holdingListKeys(current, owners.at(-1))]
			});
			if (repointed) continue;
			for (const owner of owners) if (typeof owner.id === "string") this.touched.add(owner.id);
		}
	}
	namesReplaced(value) {
		if (!this.replaced) return false;
		if (Array.isArray(value)) return value.some((item) => this.namesReplaced(item));
		if (!isModdleElement(value)) return false;
		const key = keyOf(value);
		if (key !== void 0) return this.twins.get(key) !== value;
		return serializedNames(value).some((name) => this.namesReplaced(stored(value, name)));
	}
	contentTaken(element) {
		const content = {};
		for (const name of serializedNames(element)) {
			if (name.startsWith(ATTRIBUTE)) continue;
			content[name] = this.taken(element[name], descriptorOf(element, name));
		}
		return content;
	}
	taken(value, property) {
		if (Array.isArray(value)) return value.map((item) => this.taken(item, property));
		if (!isModdleElement(value)) return value;
		const key = keyOf(value);
		if (key !== void 0) {
			const element = this.twins.get(key);
			if (!element) throw new Untakeable(`names ${key}, which the diagram lacks`);
			return {
				kind: "live",
				element,
				contained: !property?.isReference
			};
		}
		if (property?.isReference) throw new Untakeable("names an element without an id");
		if (value.$descriptor.isGeneric) throw new Untakeable(`holds ${value.$type}, which no package types`);
		return {
			kind: "copy",
			type: value.$type,
			properties: this.contentTaken(value),
			attrs: { ...value.$attrs }
		};
	}
};
function compared$1(name, listed) {
	if (name === "id" || name === "name" || listed.has(name)) return true;
	return name.startsWith(ATTRIBUTE) && isNamespaceDeclaration(name.slice(1));
}
var Untakeable = class extends Error {};
function refusingUntakeable(subject, take) {
	try {
		return take();
	} catch (error) {
		if (error instanceof Untakeable) return `${subject} ${error.message}`;
		throw error;
	}
}
var noneOrKeyed = (value) => value === void 0 || isModdleElement(value) && keyOf(value) !== void 0;
function descriptorOf(element, name) {
	if (name.startsWith(ATTRIBUTE)) return void 0;
	return element.$descriptor.propertiesByName?.[name];
}
var isReference = (element, name) => isModdleElement(element) && Boolean(descriptorOf(element, name)?.isReference);
function referencedIds(element) {
	return (element.$descriptor.properties ?? []).filter(({ isReference, isVirtual }) => isReference && !isVirtual).flatMap(({ name }) => idsOf([element[name]].flat()));
}
function serializedNames(element) {
	return [...element.$descriptor.isGeneric ? Object.keys(element).filter((name) => !name.startsWith("$") || GENERIC_CONTENT.has(name)) : (element.$descriptor.properties ?? []).filter((property) => !property.isVirtual && Object.prototype.hasOwnProperty.call(element, property.name)).map((property) => property.name), ...Object.keys(element.$attrs ?? {}).map((name) => ATTRIBUTE + name)];
}
function propertyNames(current, next) {
	return [...new Set([...serializedNames(current), ...serializedNames(next)])];
}
function stored(element, name) {
	if (name.startsWith(ATTRIBUTE)) return element.$attrs?.[name.slice(1)];
	if (!Object.prototype.hasOwnProperty.call(element, name)) return void 0;
	const value = element[name];
	if (value === descriptorOf(element, name)?.default) return void 0;
	return Array.isArray(value) && value.length === 0 ? void 0 : value;
}
function sameValue(left, right) {
	if (left === right) return true;
	if (Array.isArray(left) || Array.isArray(right)) return Array.isArray(left) && Array.isArray(right) && left.length === right.length && left.every((item, index) => sameValue(item, right[index]));
	if (!isModdleElement(left) || !isModdleElement(right)) return false;
	const [leftKey, rightKey] = [keyOf(left), keyOf(right)];
	if (leftKey !== void 0 || rightKey !== void 0) return leftKey === rightKey;
	return left.$type === right.$type && propertyNames(left, right).every((name) => sameValue(stored(left, name), stored(right, name)));
}
var standing = (element) => STANDING_TYPES.some((type) => isType(element, type)) && !isType(element, "bpmn:EventDefinition");
function ownersOf(element) {
	const owners = [element];
	let current = element;
	while (!standing(current) && isModdleElement(current.$parent)) {
		current = current.$parent;
		if (keyOf(current) !== void 0) owners.push(current);
	}
	return owners;
}
function keyedOwnerOf(element) {
	for (let current = element; isModdleElement(current); current = current.$parent) if (typeof current.id === "string") return current;
}
function heldKey(holder, key) {
	const owner = keyedOwnerOf(holder);
	if (!owner) return void 0;
	return {
		owner,
		key: owner === holder ? localName$1(key) : unkeyedStepKeys(holder.$type, key)[0]
	};
}
function unkeyedWithin(value, found = []) {
	if (Array.isArray(value)) for (const item of value) unkeyedWithin(item, found);
	else if (isModdleElement(value) && keyOf(value) === void 0) {
		found.push(value);
		for (const name of serializedNames(value)) unkeyedWithin(stored(value, name), found);
	}
	return found;
}
var unkeyedStepKeys = (type, key) => [`${type}.${localName$1(key)}`, type];
function heldKeysOf(element, name, before, after) {
	const keys = [{
		owner: element,
		key: localName$1(name)
	}];
	for (const holder of [...unkeyedWithin(before), ...unkeyedWithin(after)]) if (!keys.some(({ key }) => key === holder.$type)) keys.push({
		owner: element,
		key: holder.$type
	});
	return keys;
}
function* containedIn(root, keyed = void 0) {
	const owner = typeof root.id === "string" ? root : keyed;
	yield {
		element: root,
		keyed: owner
	};
	for (const name of serializedNames(root)) {
		if (descriptorOf(root, name)?.isReference) continue;
		const value = stored(root, name);
		for (const child of Array.isArray(value) ? value : [value]) if (isModdleElement(child)) yield* containedIn(child, owner);
	}
}
function keyedHolderIn(roots, target) {
	for (const root of roots) for (const { element, keyed } of containedIn(root)) if (element === target) return keyed;
}
function holdingListKeys(element, top) {
	const keys = [];
	for (let child = element; child !== top && isModdleElement(child.$parent);) {
		const parent = child.$parent;
		const name = Object.keys(parent).find((candidate) => {
			const value = parent[candidate];
			return value === child || Array.isArray(value) && value.includes(child);
		});
		const key = name === void 0 ? void 0 : heldKey(parent, name);
		if (key) keys.push(key);
		child = parent;
	}
	return keys;
}
// ../../packages/bpmn-modeler/src/kernel/domain/peerTwins.ts
var DIAGRAM = "bpmndi:BPMNDiagram";
var DRAWING_DI = [
	"bpmndi:BPMNShape",
	"bpmndi:BPMNEdge",
	"bpmndi:BPMNPlane"
];
var SHOWN_ROOTS = ["bpmn:Process", "bpmn:Category"];
function needsNew(current, next, live, created) {
	if (current.$type !== next.$type) return true;
	if (next.$type === DIAGRAM) {
		const drawn = isModdleElement(next.plane) ? drawnElementOf(next.plane)?.id : void 0;
		return drawn !== void 0 && created.has(drawn);
	}
	if (!DRAWING_DI.includes(next.$type)) return false;
	const drawn = drawnElementOf(next)?.id;
	return current.isExpanded !== next.isExpanded || drawn !== void 0 && (created.has(drawn) || drawnElementOf(current) !== live.get(drawn));
}
var shownNowhere = (element) => isModdleElement(element.$parent) && element.$parent.$type === "bpmn:Definitions" && !isDiType(element.$type) && !SHOWN_ROOTS.includes(element.$type);
function peerTwinsOf(live, incoming, create) {
	const twins = new Map();
	const created = new Set();
	const removed = [];
	for (const [key, next] of incoming) {
		const current = live.get(key);
		if (current && !needsNew(current, next, live, created)) {
			twins.set(key, current);
			continue;
		}
		if (shownNowhere(next)) return `nothing shows ${key}, which is new`;
		created.add(key);
		twins.set(key, create(next.$type));
		if (current) removed.push(current);
	}
	for (const [key, current] of live) {
		if (incoming.has(key)) continue;
		if (shownNowhere(current)) return `nothing shows ${key}, which is gone`;
		removed.push(current);
	}
	return {
		twins,
		created,
		removed
	};
}
// ../../packages/bpmn-modeler/src/kernel/domain/peerChange.ts
var SHAPE = "bpmndi:BPMNShape";
var EDGE = "bpmndi:BPMNEdge";
var PLANE = "bpmndi:BPMNPlane";
var REFERENCE_LISTS = ["flowNodeRef"];
function full$1(reason) {
	return {
		kind: "full",
		reason
	};
}
function indexByKey(root) {
	const byKey = new Map();
	let duplicate;
	walkContainment(root, (element) => {
		const key = keyOf(element);
		if (key === void 0) return;
		if (byKey.has(key)) duplicate ??= key;
		byKey.set(key, element);
	});
	return duplicate ?? byKey;
}
function parentKeyOf(element) {
	return isModdleElement(element.$parent) ? keyOf(element.$parent) : void 0;
}
function boundsOf(value) {
	if (!isModdleElement(value)) return void 0;
	const { x, y, width, height } = value;
	return {
		x,
		y,
		width,
		height
	};
}
function sameBounds(left, right) {
	if (!left || !right) return left === right;
	return left.x === right.x && left.y === right.y && left.width === right.width && left.height === right.height;
}
function pointsOf(value) {
	return moddleElements(value).map((point) => ({
		x: point.x,
		y: point.y
	}));
}
function samePoints(left, right) {
	return left.length === right.length && left.every((point, index) => point.x === right[index].x && point.y === right[index].y);
}
var labelOf = (di) => isModdleElement(di.label) ? di.label : void 0;
function setsAttribute(current, next) {
	const held = new Map([...ownAttributeEntries(current)].map(({ name, value }) => [name, value]));
	return [...ownAttributeEntries(next)].some(({ property, name, value }) => !property?.isReference && held.get(name) !== value);
}
function twinsIn(incoming, twins) {
	const members = [];
	for (const member of Array.isArray(incoming) ? incoming : []) {
		const key = isModdleElement(member) ? keyOf(member) : void 0;
		const twin = key === void 0 ? void 0 : twins.get(key);
		if (!twin) return void 0;
		members.push(twin);
	}
	return members;
}
var sameMembers = (left, right) => left.length === right.length && left.every((member, index) => member === right[index]);
var Comparison = class {
	constructor(twins, replaced) {
		_defineProperty(this, "twins", void 0);
		_defineProperty(this, "edits", []);
		_defineProperty(this, "held", void 0);
		_defineProperty(this, "planes", []);
		_defineProperty(this, "touchedIds", new Set());
		_defineProperty(this, "redrawn", new Set());
		_defineProperty(this, "moved", []);
		this.twins = twins;
		this.held = new HeldProperties(twins, replaced);
	}
	pair(current, next) {
		const key = keyOf(next);
		if (parentKeyOf(current) !== parentKeyOf(next)) this.redrawn.add(key);
		const parent = this.parentOf(next);
		if (parent && current.$parent !== parent) this.moved.push({
			element: current,
			parent
		});
		if (next.$type === SHAPE || next.$type === EDGE) return this.di(key, current, next);
		if (next.$type === PLANE) return this.plane(key, current, next);
		if (current.name !== next.name) {
			this.edits.push({
				kind: "name",
				element: current,
				name: next.name
			});
			this.touchedIds.add(key);
		}
		return this.held.compare(key, current, next, this.lists(key, current, next));
	}
	parentOf(next) {
		const key = parentKeyOf(next);
		return key === void 0 ? void 0 : this.twins.get(key);
	}
	di(key, current, next) {
		const drawn = drawnElementOf(next)?.id;
		if (drawn === void 0) return `${key} draws nothing`;
		const touch = (edit) => {
			this.edits.push(edit);
			this.touchedIds.add(drawn);
		};
		if (next.$type === SHAPE) {
			const bounds = boundsOf(next.bounds);
			if (!bounds || !boundsOf(current.bounds)) return `${key} has no bounds`;
			if (!sameBounds(boundsOf(current.bounds), bounds)) touch({
				kind: "bounds",
				di: current,
				bounds
			});
		} else {
			const waypoints = pointsOf(next.waypoint);
			if (waypoints.length < 2) return `${key} has fewer than two waypoints`;
			if (!samePoints(pointsOf(current.waypoint), waypoints)) touch({
				kind: "waypoints",
				di: current,
				waypoints
			});
		}
		const [label, nextLabel] = [labelOf(current), labelOf(next)];
		if (Boolean(label) !== Boolean(nextLabel) || !sameBounds(boundsOf(label?.bounds), boundsOf(nextLabel?.bounds))) touch({
			kind: "label",
			di: current,
			label: nextLabel && { bounds: boundsOf(nextLabel.bounds) }
		});
	}
	plane(key, current, next) {
		const planeElement = twinsIn(next.planeElement, this.twins);
		if (!planeElement) return `${key} lists a DI element without a key`;
		this.planes.push({
			plane: current,
			planeElement
		});
	}
	lists(key, current, next) {
		const listed = new Set();
		const properties = [...containmentProperties(next), ...REFERENCE_LISTS];
		for (const property of properties) {
			if (!Array.isArray(next[property]) && !Array.isArray(current[property])) continue;
			const members = twinsIn(next[property], this.twins);
			const listedNow = Array.isArray(current[property]) ? current[property] : [];
			if (!members || !listedNow.every((member) => isModdleElement(member) && keyOf(member))) continue;
			listed.add(property);
			const before = moddleElements(listedNow);
			if (sameMembers(before, members)) continue;
			this.edits.push({
				kind: "list",
				owner: current,
				property,
				members,
				before
			});
			if (property === "eventDefinitions") this.redrawn.add(key);
		}
		return listed;
	}
};
function comparePeerChange(live, incoming, create) {
	return compared(live, incoming, create, false);
}
function compared(live, incoming, create, relinked) {
	const liveByKey = indexByKey(live);
	if (typeof liveByKey === "string") return full$1(`${liveByKey} is not unique`);
	const incomingByKey = indexByKey(incoming);
	if (typeof incomingByKey === "string") return full$1(`${incomingByKey} is not unique`);
	const peerTwins = peerTwinsOf(liveByKey, incomingByKey, create);
	if (typeof peerTwins === "string") return full$1(peerTwins);
	const { twins, removed } = peerTwins;
	const comparison = new Comparison(twins, relinked || removed.length > 0);
	const created = [];
	const di = [];
	for (const [key, next] of incomingByKey) {
		const element = twins.get(key);
		if (peerTwins.created.has(key)) {
			const content = comparison.held.contentOf(key, next);
			if (typeof content === "string") return full$1(content);
			created.push({
				element,
				content,
				attrs: { ...next.$attrs },
				parent: comparison.parentOf(next),
				incoming: next
			});
			continue;
		}
		if (next.$type === SHAPE || next.$type === EDGE) di.push([element, next]);
		const reason = comparison.pair(element, next);
		if (reason) return full$1(reason);
	}
	const { edits, planes, touchedIds, held, moved } = comparison;
	const redrawn = new Set([...comparison.redrawn, ...held.redrawn]);
	const structural = created.length + removed.length + redrawn.size + moved.length > 0;
	const dressed = structural && di.find(([current, next]) => setsAttribute(current, next));
	if (dressed) return full$1(`${keyOf(dressed[1])} gets an attribute the patch does not write`);
	return {
		kind: "patch",
		edits: [...edits, ...held.found],
		planes,
		touchedIds: new Set([...touchedIds, ...held.touched]),
		holdingIds: held.touched,
		...structural && { structure: {
			created,
			removed,
			redrawn,
			moved,
			twins
		} }
	};
}
function patchHolds(exported, expected) {
	return exported === expected;
}
function patchLinksHold(live, incoming) {
	const nothingTaken = ($type) => ({ $type });
	const left = compared(live, incoming, nothingTaken, true);
	return left.kind === "patch" && left.edits.length === 0 && !left.structure;
}
// ../../packages/bpmn-modeler/src/kernel/domain/undoAcrossPatch.ts
var propertyAspect = (id, key) => `${id}#${key}`;
var laneMemberKey = (flowNodeId) => `flowNodeRef ${flowNodeId}`;
var PROPERTY_COMMANDS = new Set([
	"element.updateProperties",
	"element.updateModdleProperties",
	"element.updateLabel"
]);
var BOOKKEEPING_COMMANDS = new Set([
	"id.updateClaim",
	"lane.updateRefs",
	"group.updateRefs"
]);
var WHOLE_SUBJECTS = {
	"shape.create": ["shape"],
	"shape.delete": ["shape"],
	"shape.append": ["shape", "connection"],
	"shape.replace": ["oldShape", "newShape"],
	"connection.create": ["connection"],
	"connection.delete": ["connection"],
	"elements.create": ["elements"],
	"elements.delete": ["elements"],
	"label.create": ["shape", "labelTarget"],
	"label.delete": ["shape", "labelTarget"]
};
var GEOMETRY_COMMANDS = new Set([
	"shape.move",
	"shape.resize",
	"elements.move",
	"elements.align",
	"elements.distribute",
	"connection.move",
	"connection.layout",
	"connection.updateWaypoints",
	"connection.reconnect",
	"element.updateAttachment",
	"spaceTool",
	"lane.add",
	"lane.resize",
	"lane.split"
]);
var END_KEYS = new Set([
	"source",
	"target",
	"newSource",
	"newTarget",
	"oldSource",
	"oldTarget"
]);
var RECONNECT_WRITES = {
	connection: "conditionExpression",
	oldSource: "default",
	newSource: "default"
};
var CONTAINER_PAIRS = [
	["oldParent", "newParent"],
	["oldHost", "newHost"],
	["oldRoot", "newRoot"]
];
var ROOT_KEYS = new Set(["oldRoot", "newRoot"]);
var PARENT_KEYS = new Set([
	"parent",
	"connectionParent",
	"host",
	"rootElement",
	...CONTAINER_PAIRS.flat()
]);
var CONTAINER_CHANGES = new Set([
	"shape.move",
	"connection.move",
	"element.updateAttachment"
]);
function containersPlaced(action) {
	const containers = action.held.filter((element) => PARENT_KEYS.has(element.key));
	if (!CONTAINER_CHANGES.has(action.command)) return GEOMETRY_COMMANDS.has(action.command) ? [] : containers.map(({ id }) => id);
	const idUnder = (key) => containers.find((element) => element.key === key)?.id;
	return CONTAINER_PAIRS.flatMap(([before, after]) => idUnder(before) === idUnder(after) ? [] : containers.filter((element) => element.key === before || element.key === after).map(({ id }) => id));
}
function propertiesWritten(action) {
	const named = action.properties.filter(({ di }) => !di);
	const added = action.command === "connection.reconnect" ? action.held.filter(({ key }) => key in RECONNECT_WRITES) : [];
	return new Set([...named.map(({ owner, key }) => propertyAspect(owner, key)), ...added.map(({ key, id }) => propertyAspect(id, RECONNECT_WRITES[key]))]);
}
function actionHoldings(action) {
	const existence = new Set(action.held.map(({ id }) => id));
	const geometry = new Set(action.properties.filter(({ di }) => di).map(({ owner }) => owner));
	const subjects = new Set();
	const properties = propertiesWritten(action);
	const whole = new Set();
	const holdings = {
		existence,
		geometry,
		subjects,
		properties,
		whole
	};
	const bring = (brought) => {
		for (const id of brought?.ids ?? []) whole.add(id);
		for (const id of brought?.references ?? []) existence.add(id);
	};
	bring(action.brings?.());
	if (PROPERTY_COMMANDS.has(action.command) || BOOKKEEPING_COMMANDS.has(action.command)) return holdings;
	const wholes = WHOLE_SUBJECTS[action.command];
	const known = wholes !== void 0 || GEOMETRY_COMMANDS.has(action.command);
	for (const id of containersPlaced(action)) geometry.add(id);
	for (const { key, id } of action.held) if (ROOT_KEYS.has(key)) subjects.add(id);
	for (const element of action.held) {
		if (PARENT_KEYS.has(element.key)) continue;
		if (!known || wholes?.includes(element.key)) {
			whole.add(element.id);
			bring(element.brings?.());
		} else if (END_KEYS.has(element.key)) geometry.add(element.id);
		else if (!wholes) {
			geometry.add(element.id);
			subjects.add(element.id);
		}
		for (const end of element.ends) geometry.add(end);
	}
	return holdings;
}
var intersects = (left, right) => [...left].some((value) => right.has(value));
var ownerOf$1 = (aspect) => aspect.slice(0, aspect.indexOf("#"));
function stepConflicts(holdings, peer) {
	return holdings.some((held) => intersects(peer.existence, held.existence) || intersects(peer.existence, held.whole) || intersects(peer.geometry, held.geometry) || intersects(peer.geometry, held.whole) || intersects(peer.joined, held.subjects) || intersects(peer.joined, held.whole) || intersects(peer.properties, held.properties) || [...peer.properties].some((aspect) => held.whole.has(ownerOf$1(aspect))));
}
function trimmedHistory(steps, peer) {
	const undo = steps.filter((step) => step.undoable);
	const redo = steps.filter((step) => !step.undoable);
	const conflicts = (step) => stepConflicts(step.holdings, peer);
	const newestUndo = undo.findLastIndex(conflicts);
	const firstRedo = redo.findIndex(conflicts);
	return {
		dropUndo: newestUndo + 1,
		dropRedo: firstRedo < 0 ? 0 : redo.length - firstRedo
	};
}
var joinedOrLeft = (before, members) => [...members.filter((member) => !before.includes(member)), ...before.filter((member) => !members.includes(member))];
function referencedIn(value) {
	if (isTakenList(value)) return value.flatMap(referencedIn);
	if (typeof value !== "object") return [];
	if (value.kind === "copy") return Object.values(value.properties).flatMap(referencedIn);
	return value.contained ? [] : [value.element];
}
function peerAspectsOf(change, cascade) {
	const comeOrGone = [...(change.structure?.created ?? []).map(({ incoming }) => incoming), ...change.structure?.removed ?? []];
	const existence = new Set([...cascade.redrawn, ...idsOf(comeOrGone)]);
	const geometry = new Set([...cascade.placed, ...existence]);
	const joined = new Set([
		...cascade.joined,
		...comeOrGone.flatMap((element) => idsOf(moddleElements(element.flowNodeRef))),
		...(change.structure?.created ?? []).flatMap(({ content }) => idsOf(Object.values(content).flatMap(referencedIn)))
	]);
	const properties = new Set();
	for (const edit of change.edits) {
		if (edit.kind === "list") {
			if (edit.property !== "flowNodeRef") continue;
			const members = idsOf(joinedOrLeft(edit.before, edit.members));
			for (const lane of idsOf([edit.owner])) {
				for (const id of [lane, ...members]) joined.add(id);
				for (const id of members) properties.add(propertyAspect(lane, laneMemberKey(id)));
			}
			continue;
		}
		if (edit.kind === "property") {
			if (!edit.repointed) for (const id of idsOf(referencedIn(edit.value))) joined.add(id);
			for (const { owner, key } of edit.keys) {
				const id = idOf(owner);
				if (id === void 0) return {
					kind: "incomplete",
					reason: `${key} has an owner without an id`
				};
				properties.add(propertyAspect(id, key));
			}
			continue;
		}
		const id = idOf(edit.kind === "name" ? edit.element : edit.di.bpmnElement);
		if (id === void 0) return {
			kind: "incomplete",
			reason: `a ${edit.kind} edit has no id`
		};
		if (edit.kind === "name") properties.add(propertyAspect(id, "name"));
		else geometry.add(id);
	}
	return {
		kind: "complete",
		aspects: {
			existence,
			geometry,
			joined,
			properties
		}
	};
}
// ../../packages/bpmn-modeler/src/kernel/domain/drawingMarkup.ts
var escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function withoutIds(markup) {
	const numbers = new Map();
	for (const [, id] of markup.matchAll(/\bid="([^"]+)"/g)) if (!numbers.has(id)) numbers.set(id, `#${numbers.size}`);
	if (numbers.size === 0) return markup;
	const alternatives = [...numbers.keys()].sort((a, b) => b.length - a.length).map(escaped);
	const whole = new RegExp(`(?<![\\w.:-])(?:${alternatives.join("|")})(?![\\w.:-])`, "g");
	return markup.replace(whole, (id) => numbers.get(id));
}
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/structuralPatchInternals.ts
function renewDrilldown(overlays, shape) {
	if (overlays._canDrillDown(shape)) overlays._addOverlay(shape);
	else overlays._removeOverlay(shape);
}
function markAsDrawn(incoming, drawn) {
	if (drawn.isMarkerVisible === true) incoming.isMarkerVisible ??= true;
}
var ENDS = [
	"source",
	"target",
	"host"
];
var endsOf = (element) => ENDS.filter((end) => end === "host" ? is$1(element, "bpmn:BoundaryEvent") : Boolean(element.waypoints));
var isSubProcess = (element) => is$1(element, "bpmn:SubProcess");
// ../../packages/bpmn-modeler/src/kernel/service/canvasRebuild.ts
var isConnection$1 = (element) => Boolean(element.waypoints);
function dropLabel(canvas, label) {
	canvas.removeShape(label);
	label.labelTarget = void 0;
}
function anchorsOf(semantic) {
	const { sourceRef, targetRef, attachedToRef, $parent } = semantic;
	return [
		sourceRef,
		targetRef,
		attachedToRef,
		$parent
	].flat();
}
var CanvasRebuild = class {
	constructor(services, structure, walk) {
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "structure", void 0);
		_defineProperty(this, "walk", void 0);
		_defineProperty(this, "dropped", new Set());
		_defineProperty(this, "added", []);
		_defineProperty(this, "rewired", new Set());
		_defineProperty(this, "missing", []);
		_defineProperty(this, "drawnBy", new Map());
		_defineProperty(this, "joinedElements", new Set());
		this.services = services;
		this.structure = structure;
		this.walk = walk;
	}
	plan() {
		const { redrawn } = this.structure;
		const created = new Set(this.structure.created.map(({ element }) => element));
		const drawn = this.services.elementRegistry.getAll().filter((element) => !element.labelTarget);
		const byDi = new Map(drawn.map((element) => [element.di, element]));
		const kept = new Set();
		for (const step of this.walk) {
			const { semantic, di } = this.twinsOf(step);
			if (!semantic || !di) return `${step.semantic.id} has no twin`;
			const element = byDi.get(di);
			if (created.has(semantic) || created.has(di) || redrawn.has(keyOf(semantic)) || redrawn.has(keyOf(di)) || step.parent !== void 0 && !this.drawnBy.has(step.parent)) this.missing.push(step);
			else if (element?.businessObject === semantic) {
				kept.add(element);
				this.drawnBy.set(step, element);
			} else return `the canvas does not draw ${step.semantic.id} as the last text did`;
		}
		for (const element of drawn) {
			if (kept.has(element)) continue;
			this.dropped.add(element);
			if (!element.parent && !isSubProcess(element)) return `${element.id} is the diagram's root`;
		}
		if (this.dropsAroundOpenPlane()) return "the open plane or a sub-process around it is gone";
		for (const element of kept) if (ENDS.some((end) => this.drops(element[end]))) this.rewired.add(element);
	}
	dropsAroundOpenPlane() {
		const around = new Set();
		let open = this.services.canvas.getRootElement().businessObject;
		for (; isModdleElement(open); open = open.$parent) around.add(open);
		return [...this.dropped].some(({ businessObject }) => around.has(businessObject));
	}
	drops(element) {
		return element !== void 0 && this.dropped.has(element.labelTarget ?? element);
	}
	leavesAlone(element) {
		return !this.dropped.has(element) && !this.rewired.has(element);
	}
	touched() {
		const dropped = [...this.dropped].flatMap((element) => [
			element,
			element.source,
			element.target,
			element.host,
			element.parent
		].map((touched) => touched?.businessObject));
		const drawn = this.missing.flatMap(({ semantic, parent }) => [
			semantic,
			...anchorsOf(semantic),
			parent?.semantic
		]);
		const rewired = [...this.rewired].map(({ businessObject }) => businessObject);
		return new Set(idsOf([
			...dropped,
			...drawn,
			...rewired
		]));
	}
	drop() {
		const { canvas } = this.services;
		const depth = (element) => element.parent ? 1 + depth(element.parent) : 0;
		const connections = [...this.dropped].filter(isConnection$1);
		const deepestFirst = [...this.dropped].filter((element) => !isConnection$1(element)).map((element) => ({
			element,
			depth: depth(element)
		})).sort((a, b) => b.depth - a.depth).map(({ element }) => element);
		for (const element of [...connections, ...deepestFirst]) {
			this.join(element);
			if (element.label) dropLabel(canvas, element.label);
			if (element.children?.length) throw new Error(`${element.id} still holds children`);
			if (isConnection$1(element)) {
				canvas.removeConnection(element);
				element.source = void 0;
				element.target = void 0;
			} else if (element.parent) {
				canvas.removeShape(element);
				element.host = void 0;
			} else canvas.removeRootElement(element);
		}
	}
	draw() {
		for (const step of this.missing) {
			const { semantic, di } = this.twinsOf(step);
			const parent = step.parent && this.drawnBy.get(step.parent);
			let element;
			try {
				element = this.services.bpmnImporter.add(semantic, di, parent);
			} catch (error) {
				return `the importer does not draw ${semantic.id}: ${String(error)}`;
			}
			this.drawnBy.set(step, element);
			this.added.push(element);
			this.join(element);
		}
		const { elementRegistry } = this.services;
		for (const element of this.rewired) for (const end of ENDS) {
			const old = element[end];
			if (!old || !this.dropped.has(old)) continue;
			const next = elementRegistry.get(old.id);
			if (!next) return `${element.id} lost its ${end}`;
			element[end] = next;
		}
		for (const element of [...this.added, ...this.rewired]) if ([element, ...endsOf(element).map((end) => element[end])].some((other) => !other || elementRegistry.get(other.id) !== other)) return `${element.id} hangs on an element the canvas does not hold`;
		this.renewDrilldowns();
	}
	get changed() {
		const planes = [...this.joinedElements].filter((element) => !element.parent);
		return [
			...this.added,
			...this.rewired,
			...this.dropped,
			...this.subProcessesOf(planes)
		];
	}
	get redrawnIds() {
		const elements = [...this.dropped, ...this.added];
		return new Set(idsOf(elements.map((element) => element.businessObject)));
	}
	get joinedIds() {
		return new Set(idsOf([...this.joinedElements].map((element) => element.businessObject)));
	}
	renewDrilldowns() {
		const overlays = this.services.drilldownOverlayBehavior;
		if (!overlays) return;
		const elements = [
			...this.added,
			...this.joinedElements,
			...this.dropped
		];
		for (const shape of this.subProcessesOf(elements)) renewDrilldown(overlays, shape);
	}
	subProcessesOf(elements) {
		const shapes = elements.filter(isSubProcess).map((element) => this.services.elementRegistry.get(element.businessObject.id));
		return new Set(shapes.filter((shape) => Boolean(shape?.parent)));
	}
	join(element) {
		for (const other of [
			element.source,
			element.target,
			element.host,
			element.parent
		]) if (other) this.joinedElements.add(other);
	}
	twinsOf({ semantic, di }) {
		const { twins } = this.structure;
		return {
			semantic: twins.get(String(semantic.id)),
			di: twins.get(keyOf(di) ?? "")
		};
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/upstreamInternals/canvasPatchInternals.ts
function importedLabel(target, textRenderer) {
	const element = target;
	let bounds = getExternalLabelBounds(target.di, element);
	const text = getLabel(element);
	if (text && target.di.label?.bounds && bounds.width > 0) {
		const dimensions = textRenderer.getDimensions(text, {
			box: bounds,
			style: textRenderer.getExternalStyle()
		});
		bounds = {
			...bounds,
			height: Math.ceil(dimensions.height)
		};
	} else if (text) bounds = textRenderer.getExternalLabelBounds(bounds, text);
	return {
		x: Math.round(bounds.x),
		y: Math.round(bounds.y),
		width: Math.round(bounds.width),
		height: Math.round(bounds.height),
		hidden: Boolean(target.hidden) || !text
	};
}
function keepingLabelDi(targets, fire) {
	const kept = targets.map(({ di }) => {
		const bounds = di.label?.bounds;
		const copy = bounds && {
			x: bounds.x,
			y: bounds.y,
			width: bounds.width,
			height: bounds.height
		};
		return {
			di,
			label: di.label,
			bounds: copy
		};
	});
	fire();
	for (const { di, label, bounds } of kept) {
		if (label === void 0) {
			delete di.label;
			continue;
		}
		di.label = label;
		if (bounds === void 0) delete label.bounds;
		else if (label.bounds) Object.assign(label.bounds, bounds);
	}
}
function importDrawsLabel(element) {
	const semantic = element.businessObject;
	return isLabelExternal(semantic) && Boolean(getLabel(element));
}
function dockAsImported(connection) {
	new ImportDockingFix({ on: (_event, fixDockings) => fixDockings({ element: connection }) });
}
var rootOf = (element) => element.parent ? rootOf(element.parent) : element;
function importedDataStoreParent(semanticParent, bounds) {
	if (!semanticParent.parent) return semanticParent;
	const { x, y } = getBoundsMid(bounds);
	const { x: left = 0, y: top = 0, width = 0, height = 0 } = semanticParent;
	return x >= left && x <= left + width && y >= top && y <= top + height ? semanticParent : rootOf(semanticParent);
}
function importedChildren(children, indexOf) {
	const lanes = [];
	const others = [];
	const labels = new Map();
	for (const element of children) {
		if (element.labelTarget) {
			labels.set(element.labelTarget, [...labels.get(element.labelTarget) ?? [], element]);
			continue;
		}
		const index = indexOf(element);
		if (index === void 0) return void 0;
		(is$1(element.businessObject, "bpmn:Lane") ? lanes : others).push({
			element,
			index
		});
	}
	lanes.sort((a, b) => b.index - a.index);
	others.sort((a, b) => a.index - b.index);
	const ordered = [...lanes, ...others].flatMap(({ element }) => [element, ...labels.get(element) ?? []]);
	return ordered.length === children.length ? ordered : void 0;
}
function importedOrder(elements, indexOf) {
	const indexed = elements.map((element) => ({
		element,
		index: indexOf(element)
	}));
	if (indexed.some(({ index }) => index === void 0)) return void 0;
	return indexed.sort((a, b) => a.index - b.index).map(({ element }) => element);
}
// ../../packages/bpmn-modeler/src/kernel/service/canvasPatch.ts
var WALKED_LISTS = [
	"attachers",
	"incoming",
	"outgoing"
];
function referencedBy(value) {
	return (Array.isArray(value) ? value : [value]).filter((item) => isModdleElement(item) && typeof item.id === "string");
}
var roundedBounds = ({ x, y, width, height }) => ({
	x: Math.round(x),
	y: Math.round(y),
	width: Math.round(width),
	height: Math.round(height)
});
var setTyped = (element, property, value) => element.set(property, value);
var CanvasPatch = class {
	constructor(services, patch, walk) {
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "patch", void 0);
		_defineProperty(this, "walk", void 0);
		_defineProperty(this, "changed", new Set());
		_defineProperty(this, "placed", new Set());
		_defineProperty(this, "relabelled", new Set());
		_defineProperty(this, "reshaped", new Set());
		_defineProperty(this, "rendered", new Set());
		_defineProperty(this, "byDi", void 0);
		_defineProperty(this, "byBusinessObject", void 0);
		_defineProperty(this, "rebuild", void 0);
		_defineProperty(this, "unnamed", void 0);
		this.services = services;
		this.patch = patch;
		this.walk = walk;
		this.unnamed = new Set(patch.edits.flatMap((edit) => edit.kind === "name" && !edit.name ? [edit.element] : []));
		if (patch.structure && walk) this.rebuild = new CanvasRebuild(services, patch.structure, walk.steps);
	}
	plan() {
		if (this.walk) return this.rebuild?.plan();
		return this.patch.structure || this.patch.edits.some((edit) => edit.kind === "list") ? "the import's walk of the text is unknown" : void 0;
	}
	touched() {
		return this.rebuild?.touched() ?? new Set();
	}
	drops(element) {
		const drawn = element;
		return Boolean(this.rebuild?.drops(drawn)) || Boolean(drawn.labelTarget && this.unnamed.has(drawn.businessObject));
	}
	apply() {
		const { patch, rebuild } = this;
		if (rebuild) this.indexDrawn();
		const refusal = this.takeProperties() ?? this.redraw(() => {
			for (const edit of patch.edits) {
				const refused = edit.kind === "property" ? void 0 : this.edit(edit);
				if (refused) return refused;
			}
		}) ?? this.dataStoreParents() ?? this.drawInWalkOrder();
		if (refusal) return refusal;
		for (const { plane, planeElement } of patch.planes) plane.planeElement = [...planeElement];
		this.dockConnections();
		this.placeLabels();
		this.announce();
		for (const { semantic, di } of this.walk?.steps ?? []) {
			const drawn = this.services.elementRegistry.get(String(semantic.id))?.di;
			if (drawn) markAsDrawn(di, drawn);
		}
	}
	takeProperties() {
		for (const { element, content, attrs, parent } of this.patch.structure?.created ?? []) {
			if (parent) element.$parent = parent;
			for (const [name, value] of Object.entries(content)) setTyped(element, name, this.taken(value, element));
			Object.assign(element.$attrs ??= {}, attrs);
		}
		for (const edit of this.patch.edits) {
			const refusal = edit.kind === "property" ? this.property(edit) : void 0;
			if (refusal) return refusal;
		}
		return this.drawingKept();
	}
	redraw(edit) {
		const { rebuild } = this;
		const { structure } = this.patch;
		if (!rebuild || !structure) return edit();
		const { selection, contextPad, elementRegistry } = this.services;
		const selected = [...selection?.get() ?? []];
		if ([...rebuild.dropped].some((element) => contextPad?.isOpen(element))) contextPad.close();
		rebuild.drop();
		const refusal = edit() ?? this.rewire(structure) ?? rebuild.draw();
		if (refusal) return refusal;
		for (const element of [...this.changed]) if (this.drops(element)) this.changed.delete(element);
		for (const element of rebuild.changed) this.changed.add(element);
		this.indexDrawn();
		if (selected.some((element) => this.drops(element))) {
			const standing = selected.map(({ id }) => elementRegistry.get(id));
			selection.select(standing.filter((element) => element !== void 0));
		}
	}
	rewire({ created, removed, moved }) {
		const { ids } = this.services.moddle;
		for (const { id } of removed) if (id !== void 0) ids?.unclaim(id);
		for (const { element } of created) if (element.id !== void 0) ids?.claim(element.id, element);
		for (const { element, parent } of moved) element.$parent = parent;
		for (const lane of removed) this.rewireLanes(lane, moddleElements(lane.flowNodeRef), []);
		for (const { element: lane } of created) this.rewireLanes(lane, [], moddleElements(lane.flowNodeRef));
	}
	announce() {
		const elements = [...this.changed];
		if (elements.length === 0) return;
		keepingLabelDi(elements.flatMap((element) => element.labelTarget ? [element.labelTarget] : []), () => this.services.eventBus.fire("elements.changed", { elements }));
	}
	edit(edit) {
		switch (edit.kind) {
			case "name": return this.rename(edit.element, edit.name);
			case "list": return this.list(edit.owner, edit.property, edit.members);
			default: return this.geometry(edit);
		}
	}
	property(edit) {
		const shown = edit.owners.flatMap((owner) => this.drawnFor(owner));
		if (shown.length === 0 && !edit.repointed) return `${String(edit.element.id)} is drawn nowhere`;
		const element = edit.element;
		const before = edit.attribute ? element.$attrs?.[edit.property] : element[edit.property];
		const value = this.taken(edit.value, element);
		if (!edit.attribute) setTyped(element, edit.property, value);
		else if (value === void 0) delete element.$attrs?.[edit.property];
		else (element.$attrs ??= {})[edit.property] = value;
		if (edit.repointed) return void 0;
		for (const drawn of shown) {
			this.changed.add(drawn);
			this.rendered.add(drawn);
		}
		for (const referenced of [...referencedBy(before), ...referencedBy(value)]) for (const drawn of this.drawnFor(referenced)) this.rendered.add(drawn);
	}
	taken(value, parent) {
		if (isTakenList(value)) return value.map((item) => this.taken(item, parent));
		if (typeof value !== "object") return value;
		if (value.kind === "live") {
			if (value.contained) value.element.$parent = parent;
			return value.element;
		}
		const copy = this.created(value.type, parent);
		for (const [name, property] of Object.entries(value.properties)) setTyped(copy, name, this.taken(property, copy));
		Object.assign(copy.$attrs ??= {}, value.attrs);
		return copy;
	}
	drawingKept() {
		for (const element of this.rendered) {
			if (this.rebuild && !this.rebuild.leavesAlone(element)) continue;
			const visual = [...this.services.elementRegistry.getGraphics(element)?.children ?? []].find((child) => child.classList.contains("djs-visual"));
			if (!visual) continue;
			const drawn = document.createElementNS("http://www.w3.org/2000/svg", "g");
			if (element.waypoints) this.services.graphicsFactory.drawConnection(drawn, element);
			else this.services.graphicsFactory.drawShape(drawn, element);
			if (withoutIds(drawn.innerHTML) !== withoutIds(visual.innerHTML)) return `${element.id} would be drawn otherwise`;
		}
	}
	rename(businessObject, name) {
		const drawn = this.drawnFor(businessObject);
		if (drawn.length === 0) return `${String(businessObject.id)} is drawn nowhere`;
		if (name === void 0) delete businessObject.name;
		else businessObject.name = name;
		for (const element of drawn) {
			if (this.drops(element)) continue;
			this.changed.add(element);
			if (isLabelExternal(element)) this.renewLabel(element);
		}
	}
	renewLabel(element) {
		const { bpmnImporter, canvas } = this.services;
		if (importDrawsLabel(element) === !!element.label) return;
		this.relabelled.add(String(element.businessObject.id));
		if (element.label) {
			dropLabel(canvas, element.label);
			return;
		}
		const label = bpmnImporter.addLabel(element.businessObject, element.di, element);
		const siblings = element.parent.children;
		siblings.splice(siblings.indexOf(label), 1);
		siblings.splice(siblings.indexOf(element) + 1, 0, label);
	}
	list(owner, property, members) {
		const list = moddleElements(owner[property]);
		const same = members.length === list.length && members.every((m) => list.includes(m));
		if (property === "flowNodeRef") this.rewireLanes(owner, list, members);
		else if (!same) for (const drawn of this.drawnFor(owner)) this.changed.add(drawn);
		else if (!members.some((member) => this.drawnFor(member).length > 0)) return `${String(owner.id)}.${property} lists elements nothing draws`;
		setTyped(owner, property, [...members]);
	}
	drawInWalkOrder() {
		const { walk, patch } = this;
		if (!walk || !(patch.structure || patch.edits.some((edit) => edit.kind === "list"))) return;
		const places = new Map(walk.steps.map(({ semantic, di }, index) => [`${semantic.id}#${di.$type}`, index]));
		const indexOf = (element) => places.get(`${String(element.businessObject?.id)}#${element.di?.$type}`);
		const elements = this.services.elementRegistry.getAll();
		for (const label of elements) {
			const parent = label.labelTarget?.parent;
			if (!parent || label.parent === parent) continue;
			label.parent = parent;
			this.changed.add(label);
		}
		for (const element of elements) {
			const children = element.children ?? [];
			const ordered = importedChildren(children, indexOf);
			if (!ordered) return `${element.id} has a child the import's walk does not reach`;
			if (ordered.some((child, index) => child !== children[index])) {
				children.splice(0, children.length, ...ordered);
				this.changed.add(ordered[0]);
			}
			for (const property of WALKED_LISTS) {
				const list = element[property] ?? [];
				const sorted = importedOrder(list, indexOf);
				if (!sorted) return `${element.id}.${property} lists what the walk does not reach`;
				list.splice(0, list.length, ...sorted);
			}
			const lanes = moddleElements(element.businessObject?.lanes);
			const order = walk.lanes.get(String(element.businessObject?.id));
			if (lanes.length > 1 && order) {
				const laneAt = ({ id }) => order.indexOf(id);
				element.businessObject.lanes = lanes.sort((a, b) => laneAt(a) - laneAt(b));
			}
		}
	}
	rewireLanes(lane, before, after) {
		for (const flowNode of before.filter((member) => !after.includes(member))) {
			const lanes = moddleElements(flowNode.lanes).filter((member) => member !== lane);
			setTyped(flowNode, "lanes", lanes.length > 0 ? lanes : void 0);
		}
		for (const flowNode of after.filter((member) => !before.includes(member))) setTyped(flowNode, "lanes", [...moddleElements(flowNode.lanes), lane]);
	}
	geometry(edit) {
		const element = this.drawnByDi(edit.di);
		if (!element) return `${String(edit.di.id)} is not drawn`;
		const di = edit.di;
		if (edit.kind === "bounds") {
			Object.assign(di.bounds, edit.bounds);
			Object.assign(element, roundedBounds(edit.bounds));
		} else if (edit.kind === "waypoints") {
			const points = moddleElements(di.waypoint);
			if (points.length === edit.waypoints.length) points.forEach((point, index) => Object.assign(point, edit.waypoints[index]));
			else di.waypoint = edit.waypoints.map((point) => this.created("dc:Point", di, point));
			element.waypoints = edit.waypoints.map(({ x, y }) => ({
				x,
				y
			}));
		} else if (!edit.label) delete di.label;
		else {
			const label = di.label ??= this.created("bpmndi:BPMNLabel", di);
			const bounds = edit.label.bounds;
			if (!bounds) delete label.bounds;
			else if (label.bounds) Object.assign(label.bounds, bounds);
			else label.bounds = this.created("dc:Bounds", label, bounds);
		}
		if (edit.kind !== "label") this.reshaped.add(element);
		this.changed.add(element);
	}
	dockConnections() {
		const reached = [...this.reshaped].flatMap((element) => [
			...element.waypoints ? [element] : [],
			...element.incoming ?? [],
			...element.outgoing ?? []
		]);
		const { rebuild } = this;
		const rewired = rebuild ? this.drawn().filter((one) => one.waypoints && !rebuild.leavesAlone(one)) : [];
		for (const connection of new Set([...reached, ...rewired])) if (!this.drops(connection)) dockAsImported(connection);
	}
	dataStoreParents() {
		if (!this.rebuild && !this.patch.edits.some((edit) => edit.kind === "bounds")) return;
		for (const store of this.drawn()) {
			if (!is$1(store, "bpmn:DataStoreReference")) continue;
			const container = this.containerOf(store.businessObject.$parent);
			if (!container) return `${store.id} has no drawn container`;
			if (importedDataStoreParent(container, store.di.bounds) !== store.parent) return `${store.id} would be drawn in another parent`;
		}
	}
	containerOf(process) {
		const shapes = [...this.drawnFor(process), ...this.drawn().filter((element) => is$1(element, "bpmn:Participant") && element.businessObject?.processRef === process)];
		return shapes.find((shape) => !shape.parent) ?? shapes[0];
	}
	created(type, parent, attrs) {
		const element = this.services.moddle.create(type, attrs && { ...attrs });
		element.$parent = parent;
		return element;
	}
	get cascade() {
		return {
			placed: this.placed,
			redrawn: new Set([...this.rebuild?.redrawnIds ?? [], ...this.relabelled]),
			joined: this.rebuild?.joinedIds ?? new Set()
		};
	}
	placeLabels() {
		for (const element of [...this.changed]) {
			const label = element.label;
			if (!label) continue;
			const { hidden, ...bounds } = importedLabel(element, this.services.textRenderer);
			const before = [
				label.x,
				label.y,
				label.width,
				label.height,
				Boolean(label.hidden)
			];
			Object.assign(label, bounds);
			label.hidden = hidden;
			if ([
				label.x,
				label.y,
				label.width,
				label.height,
				hidden
			].some((value, index) => value !== before[index])) this.placed.add(element.id);
			this.changed.add(label);
		}
	}
	drawnByDi(di) {
		if (!this.byDi) this.indexDrawn();
		return this.byDi.get(di);
	}
	drawnFor(businessObject) {
		if (!this.byBusinessObject) this.indexDrawn();
		return this.byBusinessObject.get(businessObject) ?? [];
	}
	indexDrawn() {
		const byDi = this.byDi = new Map();
		const byBusinessObject = this.byBusinessObject = new Map();
		for (const element of this.drawn()) {
			if (element.di) byDi.set(element.di, element);
			if (!element.businessObject) continue;
			const shown = byBusinessObject.get(element.businessObject);
			if (shown) shown.push(element);
			else byBusinessObject.set(element.businessObject, [element]);
		}
	}
	drawn() {
		return this.services.elementRegistry.getAll().filter((element) => !element.labelTarget);
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/undoAcrossPatch.ts
var isObject = (value) => typeof value === "object" && value !== null;
var isModdle = (value) => typeof value.$type === "string";
var isDi = (moddle) => isDiType(moddle.$type);
function ownerOf(moddle) {
	for (let current = moddle; current; current = current.$parent) {
		if (typeof current.bpmnElement?.id === "string") return current.bpmnElement.id;
		if (typeof current.id === "string" && !isDi(current)) return current.id;
	}
}
var rootsOf = (businessObject) => [businessObject, businessObject.processRef].filter((root) => isObject(root) && isModdle(root));
function broughtIn(roots) {
	const ids = [];
	const references = [];
	for (const root of roots) walkContainment(root, (element) => {
		if (typeof element.id === "string") ids.push(element.id);
		references.push(...referencedIds(element));
	});
	return {
		ids,
		references
	};
}
function broughtBy({ businessObject, di }) {
	const { ids, references } = broughtIn(rootsOf(businessObject ?? {}));
	const beside = [di, businessObject?.categoryValueRef];
	return {
		ids: [...ids, ...idsOf(beside)],
		references
	};
}
function heldElement(key, element) {
	const target = element.labelTarget ?? element;
	const ends = Array.isArray(target.waypoints) && target.source && target.target ? [target.source.id, target.target.id] : [];
	const targetId = element.labelTarget?.id ?? element.businessObject?.id;
	return {
		key,
		id: typeof targetId === "string" && (element.type === "label" || element.id === `${targetId}_plane`) ? targetId : target.id,
		ends,
		brings: () => broughtBy(target)
	};
}
function heldBy(context) {
	if (!isObject(context)) return [];
	return Object.entries(context).flatMap(([key, value]) => [...namedIn(value)].flatMap((named) => {
		if (isDiagramElement(named)) return [heldElement(key, named)];
		const owner = ownerOf(named);
		return owner === void 0 ? [] : [{
			key,
			id: owner,
			ends: []
		}];
	}));
}
var localName = (key) => key.slice(key.indexOf(":") + 1);
function businessObjectOf(element) {
	if (!isObject(element)) return void 0;
	const businessObject = element.businessObject;
	return isObject(businessObject) ? businessObject : void 0;
}
function holderOf(moddle, businessObject) {
	if (!businessObject) return void 0;
	const holder = keyedHolderIn(rootsOf(businessObject), moddle);
	return typeof holder?.id === "string" ? holder.id : void 0;
}
var laneMembersOf = (updates) => updates.flatMap(({ flowNode, remove, add }) => [...remove, ...add].flatMap(({ id }) => typeof id === "string" && typeof flowNode.id === "string" ? [{
	owner: id,
	key: laneMemberKey(flowNode.id),
	di: false
}] : []));
function idsGiven(context) {
	if (!isObject(context)) return [];
	const { id, properties, oldProperties } = context;
	return [id, ...[properties, oldProperties].map((values) => isObject(values) && values.id)].filter((given) => typeof given === "string").map((given) => ({
		key: "id",
		id: given,
		ends: []
	}));
}
function propertiesOf(command, context) {
	if (!isObject(context)) return [];
	if (command === "lane.updateRefs") return laneMembersOf(context.updates ?? []);
	const keys = isObject(context.properties) ? Object.keys(context.properties) : [];
	const businessObject = businessObjectOf(context.element);
	const owner = ownerOf(businessObject);
	if (command === "element.updateLabel") {
		const label = businessObject && labelPropertyOf(businessObject);
		return label ? [{
			...label,
			di: false
		}] : [];
	}
	if (command === "element.updateModdleProperties" && isObject(context.moddleElement)) {
		const moddle = context.moddleElement;
		const di = isDi(moddle);
		const moddleOwner = di ? owner : ownerOf(moddle) ?? holderOf(moddle, businessObject) ?? owner;
		if (moddleOwner === void 0) return [];
		if (di || typeof moddle.id === "string") return keys.map((key) => ({
			owner: moddleOwner,
			key: localName(key),
			di
		}));
		return [...new Set(keys.flatMap((key) => unkeyedStepKeys(moddle.$type, key)))].map((key) => ({
			owner: moddleOwner,
			key,
			di
		}));
	}
	if (owner === void 0) return [];
	return keys.map((key) => ({
		owner,
		key: localName(key),
		di: key === "di"
	}));
}
function broughtByValues(context) {
	if (!isObject(context) || !isObject(context.properties)) return broughtIn([]);
	const holder = context.moddleElement ?? businessObjectOf(context.element);
	const old = isObject(context.oldProperties) ? context.oldProperties : {};
	const onOneSide = [];
	for (const [name, value] of Object.entries(context.properties)) {
		if (isReference(holder, name)) continue;
		const [after, before] = [moddleElements([value].flat()), moddleElements([old[name]].flat())];
		onOneSide.push(...after.filter((element) => !before.includes(element)), ...before.filter((element) => !after.includes(element)));
	}
	return broughtIn(onOneSide);
}
function stackActionOf({ command, context }) {
	return {
		command,
		held: [...heldBy(context), ...idsGiven(context)],
		properties: propertiesOf(command, context),
		brings: () => broughtByValues(context)
	};
}
function stepsOf(actions, undoable) {
	const steps = [];
	actions.forEach((action, index) => {
		const last = steps.at(-1);
		const holdings = actionHoldings(stackActionOf(action));
		if (last && actions[index - 1].step === action.step) {
			last.holdings.push(holdings);
			last.size++;
		} else steps.push({
			holdings: [holdings],
			undoable: index < undoable,
			size: 1
		});
	});
	return steps.map(({ size, ...step }) => ({
		step,
		size
	}));
}
function keepUndoAcross(commandStack, peer) {
	const { actions, undoable } = stackedActions(commandStack);
	const steps = stepsOf(actions, undoable);
	const trim = trimmedHistory(steps.map(({ step }) => step), peer);
	const undoSteps = steps.filter(({ step }) => step.undoable);
	const redoSteps = steps.filter(({ step }) => !step.undoable);
	const sizeOf = (list) => list.reduce((sum, { size }) => sum + size, 0);
	dropStackedActions(commandStack, sizeOf(undoSteps.slice(0, trim.dropUndo)), sizeOf(redoSteps.slice(redoSteps.length - trim.dropRedo)));
	return trim;
}
// ../../packages/bpmn-modeler/src/kernel/service/peerPatch.ts
var full = (reason, inspected) => ({
	kind: "full",
	reason,
	inspected
});
var PeerPatch = class {
	constructor(services, importDiagram, heldInput, reportError) {
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "importDiagram", void 0);
		_defineProperty(this, "heldInput", void 0);
		_defineProperty(this, "reportError", void 0);
		this.services = services;
		this.importDiagram = importDiagram;
		this.heldInput = heldInput;
		this.reportError = reportError;
	}
	async attempt(xml) {
		const instance = this.services.instance;
		if (!instance.getDefinitions?.()) return full("no diagram is open");
		const inspected = await this.importDiagram.inspect(instance, xml);
		if (inspected.kind === "rejected") return full("the text is unreadable", inspected);
		try {
			return await this.patch(xml, inspected);
		} catch (error) {
			return {
				kind: "full",
				reason: "the patch threw",
				inspected,
				error
			};
		}
	}
	async patch(xml, inspected) {
		const instance = this.services.instance;
		const parsed = inspected.parsed;
		const live = instance.getDefinitions?.();
		if (!live) return full("no diagram is open", inspected);
		const moddle = this.services.service("moddle");
		const change = comparePeerChange(live, parsed.rootElement, (type) => moddle.create(type));
		if (change.kind === "full") return full(change.reason, inspected);
		const canvasPatch = new CanvasPatch(this.canvasServices(), change, parsed.walk);
		const refusal = canvasPatch.plan() ?? this.inputInTheWay(change, canvasPatch) ?? canvasPatch.apply();
		if (refusal) return full(refusal, inspected);
		if (change.structure && !patchLinksHold(live, parsed.rootElement)) return full("the patched definitions are linked otherwise than the text", inspected);
		const droppedSteps = this.keepUndo(change, canvasPatch.cascade);
		this.services.optionalService(DI_ORDERING_SERVICE)?.rememberFileOrder();
		const [exported, expected] = await Promise.all([instance.saveXML({ format: true }), this.services.service("moddle").toXML(parsed.rootElement, { format: true })]);
		if (!patchHolds(exported.xml ?? "", expected.xml)) return full("the patched export differs from the text", inspected);
		this.services.service("eventBus").fire(DIAGRAM_PATCHED, { xml });
		return {
			kind: "patched",
			result: { warnings: [...parsed.warnings] },
			droppedSteps
		};
	}
	keepUndo(change, cascade) {
		const commandStack = this.services.optionalService("commandStack");
		if (!commandStack) return false;
		const hadSteps = commandStack.canUndo() || commandStack.canRedo();
		const report = peerAspectsOf(change, cascade);
		if (report.kind === "complete") try {
			const trim = keepUndoAcross(commandStack, report.aspects);
			return trim.dropUndo + trim.dropRedo > 0;
		} catch (error) {
			this.reportError(error);
		}
		commandStack.clear(false);
		return hadSteps;
	}
	inputInTheWay(change, canvasPatch) {
		const drawnAnew = canvasPatch.touched();
		return patchSparesHeldInput({
			ids: new Set([...change.touchedIds, ...drawnAnew]),
			holdingIds: new Set([...change.holdingIds, ...drawnAnew]),
			drops: (element) => canvasPatch.drops(element)
		}, this.heldInput.heldInput()) ? void 0 : "the change touches input the user holds";
	}
	canvasServices() {
		const services = this.services;
		return {
			elementRegistry: services.service("elementRegistry"),
			moddle: services.service("moddle"),
			textRenderer: services.service("textRenderer"),
			eventBus: services.service("eventBus"),
			graphicsFactory: services.service("graphicsFactory"),
			canvas: services.service("canvas"),
			bpmnImporter: services.service("bpmnImporter"),
			drilldownOverlayBehavior: services.optionalService("drilldownOverlayBehavior"),
			selection: services.optionalService("selection"),
			contextPad: services.optionalService("contextPad")
		};
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/reporting.ts
function createReporter(sinks) {
	return {
		warn(message) {
			console.warn(message);
			sinks.onWarning?.(message);
		},
		reportLostEdit(report) {
			console.warn(report.warning);
			if (sinks.onEditLost) sinks.onEditLost(report);
			else sinks.onWarning?.(report.warning);
		},
		reportError(error) {
			if (sinks.onError) sinks.onError(error);
			else console.error(error);
		}
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/scriptTabHolding.ts
var NOTHING$1 = {};
var ScriptTabHolding = class {
	constructor(services) {
		_defineProperty(this, "services", void 0);
		this.services = services;
	}
	heldElements() {
		const open = this.services.liveService(OPEN_SCRIPT_EDITORS_STORE)?.all();
		return open?.length ? holdsHeldPropertiesOf(open.map((script) => script.elementId)) : HOLDS_NOTHING;
	}
	capture() {
		return NOTHING$1;
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/searchPadCarry.ts
var NOTHING = {};
var SearchPadCarry = class {
	constructor(services) {
		_defineProperty(this, "services", void 0);
		_defineProperty(this, "keptWhileLocked", true);
		this.services = services;
	}
	heldElements() {
		return this.searchPad()?.isOpen() ? HOLDS_UNKNOWN : HOLDS_NOTHING;
	}
	capture() {
		const held = SearchPadAcrossImport.holdOpen(this.searchPad());
		return held ? { resume: () => this.resume(held) } : NOTHING;
	}
	resume(held) {
		held.refreshOn({
			searchPad: this.searchPad(),
			canvas: this.services.liveService("canvas"),
			elementRegistry: this.services.liveService("elementRegistry")
		});
		return [];
	}
	searchPad() {
		return this.services.liveService("searchPad");
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/surfaceBase.ts
async function loadSurfaceBase(base) {
	const constructor = isBaseConstructor(base) ? base : baseOfLoaded(await base());
	if (!isBaseConstructor(constructor)) throw new TypeError("the base is neither a bpmn-js constructor nor a loader of one");
	return constructor;
}
// ../../packages/bpmn-modeler/src/kernel/service/initialViewport.ts
var InitialViewportLatch = class {
	constructor(ports) {
		_defineProperty(this, "ports", void 0);
		_defineProperty(this, "decided", false);
		_defineProperty(this, "pending", void 0);
		this.ports = ports;
	}
	get isDecided() {
		return this.decided;
	}
	reset() {
		this.decided = false;
		this.pending = void 0;
	}
	markDecided() {
		this.decided = true;
		this.pending = void 0;
	}
	hold(viewport) {
		this.pending = viewport;
	}
	applyOnce() {
		if (this.decided) return true;
		const applied = this.pending !== void 0 ? this.ports.applyViewport(this.pending) : this.ports.fitViewport();
		if (applied) this.markDecided();
		return applied;
	}
};
function armInitialViewportPolicy(canvas, surface) {
	surface.resetInitialViewportDecision();
	const stop = observeCanvasSize(canvas, canvas.getContainer(), { applyInitialViewport: () => surface.applyInitialViewportOnce() });
	surface.fitViewport();
	return stop;
}
// ../../packages/bpmn-modeler/src/kernel/service/rootElement.ts
var IMPLICIT_ROOT_PREFIX = "__implicitroot";
var CanvasRootElementManager = class {
	constructor(getService) {
		_defineProperty(this, "getService", void 0);
		this.getService = getService;
	}
	getRootElementId() {
		const root = this.getService("canvas").getRootElement();
		if (!root || root.id.startsWith(IMPLICIT_ROOT_PREFIX)) return;
		return root.id;
	}
	setRootElementById(id) {
		if (!id) return false;
		const canvas = this.getService("canvas");
		if (canvas.getRootElement()?.id === id) return false;
		const element = this.getService("elementRegistry").get(id);
		if (!element) return false;
		canvas.setRootElement(element);
		return true;
	}
	onRootChanged(cb) {
		const eventBus = this.getService("eventBus");
		const handler = (event) => {
			const id = event.element?.id;
			cb(id && !id.startsWith(IMPLICIT_ROOT_PREFIX) ? id : void 0);
		};
		eventBus.on("root.set", handler);
		return () => eventBus.off("root.set", handler);
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/selection.ts
var ElementSelectionManager = class {
	constructor(getService) {
		_defineProperty(this, "getService", void 0);
		this.getService = getService;
	}
	getSelectedElementIds() {
		return this.getService("selection").get().map((el) => el.id);
	}
	selectElementsByIds(ids) {
		const registry = this.getService("elementRegistry");
		const elements = ids.map((id) => registry.get(id)).filter(Boolean);
		this.getService("selection").select(elements);
	}
	onSelectionChanged(cb) {
		const eventBus = this.getService("eventBus");
		const handler = (event) => {
			cb((event.newSelection ?? []).map((el) => el.id));
		};
		eventBus.on("selection.changed", handler);
		return () => eventBus.off("selection.changed", handler);
	}
};
// ../../packages/bpmn-modeler/src/kernel/domain/elementGeometry.ts
function centreOf(element) {
	if (typeof element.x === "number" && typeof element.y === "number") return {
		x: element.x + (element.width ?? 0) / 2,
		y: element.y + (element.height ?? 0) / 2
	};
	const wps = element.waypoints;
	if (wps && wps.length > 0) {
		let minX = wps[0].x;
		let maxX = wps[0].x;
		let minY = wps[0].y;
		let maxY = wps[0].y;
		for (let i = 1; i < wps.length; i++) {
			const p = wps[i];
			if (p.x < minX) minX = p.x;
			if (p.x > maxX) maxX = p.x;
			if (p.y < minY) minY = p.y;
			if (p.y > maxY) maxY = p.y;
		}
		return {
			x: (minX + maxX) / 2,
			y: (minY + maxY) / 2
		};
	}
}
function viewboxCentredOn(centre, size) {
	const { width, height } = size;
	return {
		x: centre.x - width / 2,
		y: centre.y - height / 2,
		width,
		height
	};
}
// ../../packages/bpmn-modeler/src/kernel/service/viewport.ts
var MIN_FOCUS_ZOOM = .75;
var CanvasViewportManager = class {
	constructor(getService) {
		_defineProperty(this, "getService", void 0);
		_defineProperty(this, "latch", new InitialViewportLatch({
			applyViewport: (viewport) => this.setViewport(viewport),
			fitViewport: () => this.fitViewport()
		}));
		this.getService = getService;
	}
	getViewport() {
		const { x, y, width, height, scale } = this.getService("canvas").viewbox();
		return {
			x,
			y,
			width,
			height,
			scale
		};
	}
	isCanvasSized() {
		return isCanvasSized(this.fittableCanvas());
	}
	setViewport(viewport) {
		if (!isUsableViewbox(viewport)) {
			const fitted = this.fitViewport();
			if (fitted) this.latch.markDecided();
			return fitted;
		}
		if (!this.isCanvasSized()) {
			this.latch.hold(viewport);
			return false;
		}
		const canvas = this.getService("canvas");
		if (viewport.scale !== void 0 && Number.isFinite(viewport.scale) && viewport.scale > 0) {
			const { outer } = canvas.viewbox();
			canvas.viewbox({
				x: viewport.x,
				y: viewport.y,
				width: outer.width / viewport.scale,
				height: outer.height / viewport.scale
			});
		} else canvas.viewbox(viewport);
		this.latch.markDecided();
		return true;
	}
	applyInitialViewportOnce() {
		return this.latch.applyOnce();
	}
	resetInitialViewportDecision() {
		this.latch.reset();
	}
	fitViewport() {
		return fitCanvasToContent(this.fittableCanvas());
	}
	fittableCanvas() {
		return this.getService("canvas");
	}
	centerOnElement(id) {
		const canvas = this.getService("canvas");
		const element = this.getService("elementRegistry").get(id);
		if (!element) return false;
		const centre = centreOf(element);
		if (!centre) return false;
		if (!this.isCanvasSized()) return false;
		const viewbox = canvas.viewbox();
		const scale = viewbox.width > 0 ? viewbox.outer.width / viewbox.width : MIN_FOCUS_ZOOM;
		const width = scale < MIN_FOCUS_ZOOM ? viewbox.outer.width / MIN_FOCUS_ZOOM : viewbox.width;
		const height = scale < MIN_FOCUS_ZOOM ? viewbox.outer.height / MIN_FOCUS_ZOOM : viewbox.height;
		canvas.viewbox(viewboxCentredOn(centre, {
			width,
			height
		}));
		this.latch.markDecided();
		return true;
	}
	onViewportChanged(cb) {
		return subscribeViewboxChanged({
			eventBus: this.getService("eventBus"),
			map: ({ x, y, width, height, scale }) => ({
				x,
				y,
				width,
				height,
				scale
			}),
			onChange: cb
		});
	}
};
function subscribeViewboxChanged(options) {
	const { eventBus, debounceMs = 100, accept, map, onChange } = options;
	let timer;
	const handler = (event) => {
		if (accept && !accept(event)) {
			clearTimeout(timer);
			return;
		}
		const viewport = map(event.viewbox);
		if (!isUsableViewbox(viewport)) return;
		clearTimeout(timer);
		timer = setTimeout(() => onChange(viewport), debounceMs);
	};
	const dispose = () => {
		clearTimeout(timer);
		eventBus.off("canvas.viewbox.changed", handler);
		eventBus.off("diagram.destroy", dispose);
	};
	eventBus.on("canvas.viewbox.changed", handler);
	eventBus.on("diagram.destroy", dispose);
	return dispose;
}
// ../../packages/bpmn-modeler/src/kernel/service/viewState.ts
var CLEAR_PRIORITY$1 = 1500;
var SurfaceView = class {
	constructor(getService) {
		_defineProperty(this, "getService", void 0);
		_defineProperty(this, "viewport", void 0);
		_defineProperty(this, "selection", void 0);
		_defineProperty(this, "rootElement", void 0);
		_defineProperty(this, "initialFitObserver", new MutableDisposable());
		_defineProperty(this, "shown", false);
		_defineProperty(this, "disposed", false);
		this.getService = getService;
		this.viewport = new CanvasViewportManager(getService);
		this.selection = new ElementSelectionManager(getService);
		this.rootElement = new CanvasRootElementManager(getService);
	}
	diagramLoaded() {
		this.shown = true;
		this.initialFitObserver.set(armInitialViewportPolicy(this.getService("canvas"), this.viewport));
	}
	capture() {
		return {
			rootElementId: this.rootElement.getRootElementId(),
			viewport: this.viewport.getViewport(),
			selectedElementIds: this.selection.getSelectedElementIds()
		};
	}
	apply(state) {
		this.rootElement.setRootElementById(state.rootElementId);
		if (restoresViewboxOn(state.rootElementId, this.rootElement.getRootElementId())) this.viewport.setViewport(state.viewport);
		else this.viewport.fitViewport();
		this.selection.selectElementsByIds(state.selectedElementIds);
	}
	async keepAcross(reimport) {
		if (!this.shown) return reimport();
		const snapshot = this.capture();
		const eventBus = this.getService("eventBus");
		let cleared = false;
		const noteClear = () => {
			cleared = true;
		};
		eventBus.on("diagram.clear", CLEAR_PRIORITY$1, noteClear);
		let imported = false;
		try {
			const result = await reimport();
			imported = true;
			return result;
		} finally {
			eventBus.off("diagram.clear", noteClear);
			if (!this.disposed && restoresViewAfter(imported ? "imported" : "failed", cleared)) this.apply(snapshot);
		}
	}
	dispose() {
		this.disposed = true;
		this.initialFitObserver.dispose();
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/surfaceCore.ts
var SWALLOW_ALL_ERRORS = 1e4;
var THEME_ATTRIBUTE = "data-bpmn-theme";
var CONTRAST_ATTRIBUTE = "data-bpmn-contrast";
var SurfaceCore = class {
	constructor(container, roots) {
		_defineProperty(this, "container", void 0);
		_defineProperty(this, "roots", void 0);
		_defineProperty(this, "liveInstance", void 0);
		_defineProperty(this, "view", void 0);
		_defineProperty(this, "themeController", void 0);
		_defineProperty(this, "constructingEventBus", void 0);
		this.container = container;
		this.roots = roots;
	}
	get instance() {
		if (!this.liveInstance) throw new NoModelerError();
		return this.liveInstance;
	}
	get viewport() {
		return this.liveView().viewport;
	}
	get selection() {
		return this.liveView().selection;
	}
	get rootElement() {
		return this.liveView().rootElement;
	}
	rootsModule() {
		const watchConstruction = (eventBus) => {
			this.constructingEventBus = eventBus;
		};
		watchConstruction.$inject = ["eventBus"];
		return {
			__init__: [watchConstruction],
			[SURFACE_ROOTS]: ["value", this.roots]
		};
	}
	allocate(store, construct) {
		this.constructingEventBus = void 0;
		try {
			this.liveInstance = construct();
		} catch (error) {
			this.tearDownPartialConstruction();
			throw error;
		} finally {
			this.constructingEventBus = void 0;
		}
		store.add(() => {
			this.liveInstance?.destroy();
			this.liveInstance = void 0;
		});
		const view = new SurfaceView((name) => this.service(name));
		this.view = view;
		store.add(() => view.dispose());
	}
	releaseManagers() {
		this.view = void 0;
	}
	service(name) {
		return this.instance.get(name);
	}
	optionalService(name) {
		return this.instance.get(name, false) ?? void 0;
	}
	liveService(name) {
		return this.liveInstance?.get(name, false) ?? void 0;
	}
	captureViewState() {
		return this.liveView().capture();
	}
	applyViewState(state) {
		this.liveView().apply(state);
	}
	async keepViewAcross(reimport) {
		return this.liveView().keepAcross(reimport);
	}
	armInitialViewport() {
		this.liveView().diagramLoaded();
	}
	setTheme(store, theme) {
		this.themeControllerOf(store)?.setMode(theme);
	}
	setContrast(store, contrast) {
		this.themeControllerOf(store)?.setContrast(contrast);
	}
	themeControllerOf(store) {
		if (store.isDisposed) return;
		if (!this.themeController) {
			this.themeController = new ThemeController(this.roots, THEME_ATTRIBUTE, CONTRAST_ATTRIBUTE);
			store.add(() => {
				this.themeController?.dispose();
				this.themeController = void 0;
			});
		}
		return this.themeController;
	}
	tearDownPartialConstruction() {
		try {
			this.constructingEventBus?.on("error", SWALLOW_ALL_ERRORS, () => false);
			this.constructingEventBus?.fire("diagram.destroy");
		} catch {}
		this.container.replaceChildren();
	}
	liveView() {
		if (!this.view) throw new NoModelerError();
		return this.view;
	}
};
// ../../packages/bpmn-modeler/src/kernel/domain/featureFindings.ts
var POSITION_LABEL = /^(feature|plugin) #\d+$/;
function describeFinding(list, { feature, problem }) {
	return POSITION_LABEL.test(feature) ? `${feature} ${problem}` : `${list} "${feature}" ${problem}`;
}
function failedFeatureMessage(failed) {
	return describeFinding("feature", failed);
}
function droppedPluginWarning(dropped) {
	return `${describeFinding("plugin", dropped)}; the surface is built without it`;
}
// ../../packages/bpmn-modeler/src/kernel/service/surfaceFeatures.ts
function featureFailure(failed) {
	return new Error(failedFeatureMessage(failed), { cause: failed.reason });
}
function mergeSurfaceFeatures(builtIns, plugins, vocabulary, reporter) {
	const load = settleFeatures(builtIns, plugins);
	if (load.kind === "failed") throw featureFailure(load);
	const merged = mergeFeatures(load.builtIns, load.plugins, vocabulary);
	if (merged.kind === "failed") throw featureFailure(merged);
	for (const dropped of [...load.droppedPlugins, ...merged.droppedPlugins]) reporter.warn(droppedPluginWarning(dropped));
	return merged;
}
// ../../packages/bpmn-modeler/src/kernel/service/kernelSurface.ts
var KernelSurface = class {
	constructor(container, options, defaultModules) {
		_defineProperty(this, "container", void 0);
		_defineProperty(this, "options", void 0);
		_defineProperty(this, "defaultModules", void 0);
		_defineProperty(this, "core", void 0);
		_defineProperty(this, "reporter", void 0);
		_defineProperty(this, "pendingInput", void 0);
		_defineProperty(this, "carry", void 0);
		_defineProperty(this, "wiring", void 0);
		_defineProperty(this, "editing", void 0);
		_defineProperty(this, "missingEngineModdle", void 0);
		_defineProperty(this, "importDiagram", void 0);
		_defineProperty(this, "peerPatch", void 0);
		_defineProperty(this, "store", new DisposableStore());
		_defineProperty(this, "kind", void 0);
		_defineProperty(this, "modal", false);
		this.container = container;
		this.options = options;
		this.defaultModules = defaultModules;
		this.core = new SurfaceCore(container, Object.freeze([container, ...options.extraRoots ?? []]));
		this.reporter = createReporter({
			onWarning: options.onWarning,
			onError: options.onError,
			onEditLost: options.onEditLost
		});
		this.pendingInput = new PendingPanelInput(this.core);
		this.carry = new ImportCarry([
			new PanelInputCarry(this.pendingInput, this.core),
			new GestureCarry(this.core),
			new SearchPadCarry(this.core),
			new LabelEditorCarry(this.core),
			new ScriptTabHolding(this.core)
		], this.reporter, new ElementNames(this.core));
		this.wiring = new InstanceWiring(this.core, this.carry, this.reporter, options);
		this.editing = new EditingGuard(this.core, this.carry, this.reporter);
		this.importDiagram = createDiagramImport((error) => this.reporter.reportError(error));
		this.peerPatch = new PeerPatch(this.core, this.importDiagram, this.carry, (error) => this.reporter.reportError(error));
		this.missingEngineModdle = new MissingEngineModdleReport(this.core, this.reporter, options.reportMissingEngineModdle !== false);
	}
	get isModal() {
		return this.modal;
	}
	get base() {
		if (!this.kind) throw new NoModelerError();
		return this.kind;
	}
	get viewport() {
		return this.core.viewport;
	}
	get selection() {
		return this.core.selection;
	}
	get rootElement() {
		return this.core.rootElement;
	}
	async init() {
		this.store.dispose();
		const store = new DisposableStore();
		this.store = store;
		const features = this.options.features;
		const [base, ...outcomes] = await Promise.allSettled([
			loadSurfaceBase(this.options.base),
			...features,
			...this.options.plugins ?? []
		]);
		if (this.store !== store || store.isDisposed) return;
		if (base.status === "rejected") throw new Error("the surface base failed to load", { cause: base.reason });
		const Base = base.value;
		const kind = surfaceBaseKind(Base);
		const mode = this.modeOn(kind);
		const kernelModules = [
			...mode === void 0 ? [] : [createSurfaceModeModule(mode)],
			...kind === "modeler" ? [
				createEditingLockModule(),
				createMinimalWritesModule(),
				createDiagramReloadsModule()
			] : [],
			createDiagramTextGuardModule(),
			this.core.rootsModule()
		];
		const merged = mergeSurfaceFeatures(outcomes.slice(0, features.length), outcomes.slice(features.length), kernelVocabularyOf(kernelModules), this.reporter);
		const additionalModules = [
			...kernelModules,
			...this.defaultModules,
			...merged.modules
		];
		this.core.allocate(store, () => new Base({
			...merged.config,
			container: this.container,
			moddleExtensions: merged.moddleExtensions,
			additionalModules
		}));
		this.kind = kind;
		this.modal = mode !== void 0;
		this.wiring.wire(store, mode);
		this.editing.wire(store, this.core.roots);
	}
	modeOn(kind) {
		const { mode, onModeChanged } = this.options;
		if (mode !== void 0 && kind !== "modeler") {
			this.reporter.warn("mode needs a modeler base; this surface is built without one");
			return;
		}
		if (mode === void 0 && onModeChanged) this.reporter.warn("onModeChanged needs a mode on a modeler base; it is never called");
		return mode === void 0 ? void 0 : parseEditableMode(mode);
	}
	destroy() {
		this.store.dispose();
		this.core.releaseManagers();
	}
	getService(name) {
		return this.core.service(name);
	}
	optionalService(name) {
		return this.core.optionalService(name);
	}
	loadDiagram(xml) {
		return this.editing.duringImport(() => this.carry.discardAcross(() => this.importAndArm(xml)));
	}
	async importAndArm(xml, inspected) {
		const result = await this.importDiagram(this.core.instance, xml, inspected);
		this.core.armInitialViewport();
		this.missingEngineModdle.check(xml, this.kind);
		return result;
	}
	reloadDiagram(xml) {
		return this.editing.duringImport(async () => {
			const reloads = this.core.optionalService(DIAGRAM_RELOADS);
			const attempt = reloads?.patches ? await this.peerPatch.attempt(xml).catch((error) => {
				this.reporter.reportError(error);
				return {
					kind: "full",
					inspected: void 0,
					error: void 0
				};
			}) : {
				kind: "full",
				inspected: void 0,
				error: void 0
			};
			if (attempt.kind === "full" && attempt.error !== void 0) this.reporter.reportError(attempt.error);
			if (reloads) {
				reloads.lastReload = attempt.kind === "patched" ? "patched" : "imported";
				reloads.droppedSteps = attempt.kind === "patched" && attempt.droppedSteps;
			}
			if (attempt.kind === "patched") return attempt.result;
			return this.carry.carryAcross(() => this.core.keepViewAcross(() => this.importAndArm(xml, attempt.inspected)));
		});
	}
	newDiagram() {
		return this.editing.duringImport(() => this.carry.discardAcross(async () => {
			const instance = this.core.instance;
			const template = this.core.optionalService(DIAGRAM_TEMPLATE);
			const result = template ? await this.importDiagram(instance, template.newDiagramXml()) : await instance.createDiagram();
			this.core.armInitialViewport();
			return result;
		}));
	}
	async exportDiagram() {
		return exportFormattedXml(this.core.instance);
	}
	async getDiagramSvg() {
		return exportSvg(this.core.instance);
	}
	captureViewState() {
		return this.core.captureViewState();
	}
	applyViewState(state) {
		this.core.applyViewState(state);
	}
	setTheme(theme) {
		this.core.setTheme(this.store, theme);
	}
	setContrast(contrast) {
		this.core.setContrast(this.store, contrast);
	}
	hasPendingInput() {
		return this.pendingInput.hasPending();
	}
	flushPendingInput() {
		this.pendingInput.flush();
	}
	onCommandStackChanged(listener) {
		return subscribeCommandStackChanged(this.core, listener);
	}
	setMode(mode) {
		this.surfaceMode().set(mode);
	}
	getMode() {
		return this.surfaceMode().get();
	}
	surfaceMode() {
		return this.core.service(SURFACE_MODE_SERVICE);
	}
};
// ../../packages/bpmn-modeler/src/kernel/service/kernelSurfaceHandle.ts
function surfaceHandleOf(kernel) {
	const viewing = {
		base: "viewer",
		loadDiagram: (xml) => kernel.loadDiagram(xml),
		reloadDiagram: (xml) => kernel.reloadDiagram(xml),
		exportDiagram: () => kernel.exportDiagram(),
		getDiagramSvg: () => kernel.getDiagramSvg(),
		captureViewState: () => kernel.captureViewState(),
		applyViewState: (state) => kernel.applyViewState(state),
		setTheme: (theme) => kernel.setTheme(theme),
		setContrast: (contrast) => kernel.setContrast(contrast),
		destroy: () => kernel.destroy(),
		hasPendingInput: () => kernel.hasPendingInput(),
		flushPendingInput: () => kernel.flushPendingInput(),
		onCommandStackChanged: (listener) => kernel.onCommandStackChanged(listener),
		getService: (name) => kernel.getService(name),
		viewport: void 0,
		selection: void 0,
		rootElement: void 0
	};
	Object.defineProperties(viewing, {
		viewport: {
			get: () => kernel.viewport,
			enumerable: false
		},
		selection: {
			get: () => kernel.selection,
			enumerable: false
		},
		rootElement: {
			get: () => kernel.rootElement,
			enumerable: false
		}
	});
	if (kernel.base === "viewer") return viewing;
	const editing = Object.defineProperties(viewing, {
		base: {
			value: "modeler",
			enumerable: true
		},
		newDiagram: {
			value: () => kernel.newDiagram(),
			enumerable: true
		}
	});
	if (!kernel.isModal) return editing;
	return Object.defineProperties(editing, {
		setMode: {
			value: (mode) => kernel.setMode(mode),
			enumerable: true
		},
		getMode: {
			value: () => kernel.getMode(),
			enumerable: true
		}
	});
}
// ../../packages/bpmn-modeler/src/kernel/adapter/in/keyboardFocus.ts
function installKeyboardFocus(deps) {
	const installation = new AbortController();
	const handler = (event) => {
		if (event.key !== "Escape") return;
		const target = event.target;
		const isWithinInstance = target instanceof Node && deps.roots.some((root) => root.contains(target));
		const isGlobalBody = deps.handleGlobalEscape === true && target === document.body;
		if (!isWithinInstance && !isGlobalBody) return;
		if (event.defaultPrevented) return;
		if (deps.isSearchPadOpen()) {
			deps.closeSearchPad();
			focusCanvasFromKeystroke(deps.focusCanvas, installation.signal);
			return;
		}
		if (deps.isCanvasFocused() && deps.hasSelection()) {
			deps.clearSelection();
			return;
		}
		focusCanvasFromKeystroke(deps.focusCanvas, installation.signal);
	};
	document.addEventListener("keydown", handler);
	return () => {
		document.removeEventListener("keydown", handler);
		installation.abort();
	};
}
// ../../packages/bpmn-modeler/src/kernel/adapter/in/keyboardFocusModule.ts
function createKeyboardFocusModule({ handleGlobalEscape = false }) {
	function surfaceKeyboardFocus(eventBus, canvas, injector, roots) {
		const [, ...extraRoots] = roots;
		const selection = () => injector.get("selection");
		const searchPad = () => injector.get("searchPad", false);
		installForDiagramLifetime(eventBus, () => installKeyboardFocus({
			roots: [canvas.getContainer(), ...extraRoots],
			handleGlobalEscape,
			focusCanvas: () => canvas.focus(),
			isCanvasFocused: () => canvas.isFocused(),
			hasSelection: () => selection().get().length > 0,
			clearSelection: () => selection().select(null),
			isSearchPadOpen: () => searchPad()?.isOpen() ?? false,
			closeSearchPad: () => searchPad()?.close()
		}));
		return {};
	}
	surfaceKeyboardFocus.$inject = [
		"eventBus",
		"canvas",
		"injector",
		SURFACE_ROOTS
	];
	return {
		__init__: ["surfaceKeyboardFocus"],
		surfaceKeyboardFocus: ["factory", surfaceKeyboardFocus]
	};
}
// ../../packages/bpmn-modeler/src/kernel/adapter/in/bottomLeftCornerModule.ts
var AFTER_EVERY_MODULE = -1e3;
var BEFORE_THE_CANVAS$1 = 1500;
function createBottomLeftCorner(eventBus, canvas, translate, hoverTooltip) {
	const corner = CanvasCorner.create({
		corner: "bottom-left",
		label: translate(BOTTOM_LEFT_CORNER_TEXTS.label)
	});
	registerCornerTooltips(hoverTooltip, corner.element);
	eventBus.on("diagram.init", AFTER_EVERY_MODULE, () => {
		const container = canvas.getContainer();
		corner.attach(container, container.querySelector(":scope > [data-corner=\"bottom-right\"]"));
	});
	eventBus.on("diagram.destroy", BEFORE_THE_CANVAS$1, () => {
		cancelPendingTooltip(corner.element);
		corner.dispose();
	});
	return corner;
}
createBottomLeftCorner.$inject = [
	"eventBus",
	"canvas",
	"translate",
	"hoverTooltip"
];
var BottomLeftCornerModule = {
	__depends__: [hover_tooltip_default],
	__init__: [BOTTOM_LEFT_CORNER],
	[BOTTOM_LEFT_CORNER]: ["factory", createBottomLeftCorner]
};
// ../../packages/bpmn-modeler/src/kernel/adapter/in/bottomRightCornerModule.ts
var AFTER_THE_LEFT_CORNER = -1001;
var BEFORE_THE_CANVAS = 1500;
function createBottomRightCorner(eventBus, canvas, translate, hoverTooltip, injector) {
	const corner = ViewCorner.create({
		canvas,
		eventBus,
		translate,
		hoverTooltip,
		keyboard: injector.get("keyboard", false)
	});
	eventBus.on("diagram.init", AFTER_THE_LEFT_CORNER, () => corner.attach());
	eventBus.on("attach", () => corner.syncKeyHints());
	eventBus.on("diagram.destroy", BEFORE_THE_CANVAS, () => corner.dispose());
	return corner.island;
}
createBottomRightCorner.$inject = [
	"eventBus",
	"canvas",
	"translate",
	"hoverTooltip",
	"injector"
];
var BottomRightCornerModule = {
	__depends__: [hover_tooltip_default],
	__init__: [BOTTOM_RIGHT_CORNER],
	[BOTTOM_RIGHT_CORNER]: ["factory", createBottomRightCorner]
};
// ../../packages/bpmn-modeler/src/composition/kernelDefaults.ts
function kernelDefaultModules(options = {}) {
	return [
		createKeyboardFocusModule(options),
		BottomLeftCornerModule,
		BottomRightCornerModule
	];
}
// ../../packages/bpmn-modeler/src/composition/createSurface.ts
function createSurface(container, options) {
	return openSurface(container, options);
}
function buildSurface(container, options) {
	return openSurface(container, options);
}
async function openSurface(container, options) {
	const { handleGlobalEscape, ...kernelOptions } = options;
	return surfaceHandleOf(await initOrTeardown(() => new KernelSurface(container, kernelOptions, kernelDefaultModules({ handleGlobalEscape })), (surface) => surface.init()));
}
// ../../packages/bpmn-modeler/src/composition/moddlePrefixUnderTwoKeys.ts
var BASE_MODDLE_PREFIXES = BPMN_JS_MODDLE_PACKAGES.map(({ prefix }) => prefix);
function moddlePrefixUnderTwoKeys(features) {
	const byKey = Object.assign(Object.fromEntries(BASE_MODDLE_PREFIXES.map((prefix) => [prefix, { prefix }])), ...features.map((feature) => feature.moddleExtensions ?? {}));
	const seen = new Set();
	for (const [key, extension] of Object.entries(byKey)) {
		const prefix = moddlePrefixOf(key, extension);
		if (seen.has(prefix)) return prefix;
		seen.add(prefix);
	}
}
function requireOneKeyPerModdlePrefix(features) {
	const prefix = moddlePrefixUnderTwoKeys(features);
	if (prefix !== void 0) throw new Error(`package with prefix <${prefix}> already defined`);
}
// ../../node_modules/diagram-js-minimap/dist/index.esm.js
init_dist();
var MINIMAP_VIEWBOX_PADDING = 50;
var IDS = new IdGenerator();
var RANGE = {
	min: .2,
	max: 4
};
var NUM_STEPS = 10;
var DELTA_THRESHOLD = .1;
var LOW_PRIORITY$2 = 250;
var DEFAULT_DEBOUNCE_DELAY = 100;
var DEFAULT_DEBOUNCE_SKIP_DELAY = 2e3;
function Minimap(config, injector, eventBus, canvas, elementRegistry) {
	var self = this;
	this._canvas = canvas;
	this._elementRegistry = elementRegistry;
	this._eventBus = eventBus;
	this._injector = injector;
	this._config = config || {};
	this._updateTimeout = null;
	this._firstDebounceTime = null;
	this._dirty = false;
	this._state = {
		isOpen: void 0,
		isDragging: false,
		initialDragPosition: null,
		offsetViewport: null,
		cachedViewbox: null,
		dragger: null,
		svgClientRect: null,
		parentClientRect: null,
		zoomDelta: 0
	};
	this._minimapId = IDS.next();
	this._init();
	this.toggle(this._config.open || false);
	function centerViewbox(point) {
		if (!self._state._svgClientRect || isZeroDimensional(self._state._svgClientRect)) self._state._svgClientRect = self._svg.getBoundingClientRect();
		setViewboxCenteredAroundPoint(mapMousePositionToDiagramPoint({
			x: point.x - self._state._svgClientRect.left,
			y: point.y - self._state._svgClientRect.top
		}, self._svg, self._lastViewbox), self._canvas);
		self._update();
	}
	function mousedown(center) {
		return function onMousedown(event$1) {
			var point = getPoint(event$1);
			if (!self._state._svgClientRect || isZeroDimensional(self._state._svgClientRect)) self._state._svgClientRect = self._svg.getBoundingClientRect();
			if (center) centerViewbox(point);
			var diagramPoint = mapMousePositionToDiagramPoint({
				x: point.x - self._state._svgClientRect.left,
				y: point.y - self._state._svgClientRect.top
			}, self._svg, self._lastViewbox);
			var viewbox = canvas.viewbox();
			var offsetViewport = getOffsetViewport(diagramPoint, viewbox);
			var initialViewportDomRect = self._viewportDom.getBoundingClientRect();
			var offsetViewportDom = {
				x: point.x - initialViewportDomRect.left + 1,
				y: point.y - initialViewportDomRect.top + 1
			};
			assign(self._state, {
				cachedViewbox: viewbox,
				initialDragPosition: {
					x: point.x,
					y: point.y
				},
				isDragging: true,
				offsetViewport,
				offsetViewportDom,
				viewportClientRect: self._viewport.getBoundingClientRect(),
				parentClientRect: self._parent.getBoundingClientRect()
			});
			event.bind(document, "mousemove", onMousemove);
			event.bind(document, "mouseup", onMouseup);
		};
	}
	function onMousemove(event) {
		var point = getPoint(event);
		if (self._state.isDragging) {
			if (!self._state._svgClientRect || isZeroDimensional(self._state._svgClientRect)) self._state._svgClientRect = self._svg.getBoundingClientRect();
			var offsetViewportDom = self._state.offsetViewportDom, viewportClientRect = self._state.viewportClientRect, parentClientRect = self._state.parentClientRect;
			assign(self._viewportDom.style, {
				top: point.y - offsetViewportDom.y - parentClientRect.top + "px",
				left: point.x - offsetViewportDom.x - parentClientRect.left + "px"
			});
			var clipPath = getOverlayClipPath(parentClientRect, {
				top: point.y - offsetViewportDom.y - parentClientRect.top,
				left: point.x - offsetViewportDom.x - parentClientRect.left,
				width: viewportClientRect.width,
				height: viewportClientRect.height
			});
			assign(self._overlay.style, { clipPath });
			var diagramPoint = mapMousePositionToDiagramPoint({
				x: point.x - self._state._svgClientRect.left,
				y: point.y - self._state._svgClientRect.top
			}, self._svg, self._lastViewbox);
			setViewboxCenteredAroundPoint({
				x: diagramPoint.x - self._state.offsetViewport.x,
				y: diagramPoint.y - self._state.offsetViewport.y
			}, self._canvas);
		}
	}
	function onMouseup(event$1) {
		var point = getPoint(event$1);
		if (self._state.isDragging) {
			if (self._state.initialDragPosition.x === point.x && self._state.initialDragPosition.y === point.y) centerViewbox(event$1);
			self._update();
			assign(self._state, {
				cachedViewbox: null,
				initialDragPosition: null,
				isDragging: false,
				offsetViewport: null,
				offsetViewportDom: null
			});
			event.unbind(document, "mousemove", onMousemove);
			event.unbind(document, "mouseup", onMouseup);
		}
	}
	event.bind(this._viewportDom, "mousedown", mousedown(false));
	event.bind(this._svg, "mousedown", mousedown(true));
	event.bind(this._parent, "wheel", function(event) {
		event.preventDefault();
		event.stopPropagation();
		if (!event.ctrlKey) return;
		if (!self._state._svgClientRect || isZeroDimensional(self._state._svgClientRect)) self._state._svgClientRect = self._svg.getBoundingClientRect();
		if (!isPointInside(event, self._state._svgClientRect)) return;
		var factor = event.deltaMode === 0 ? .02 : .32;
		var delta = Math.sqrt(Math.pow(event.deltaY, 2) + Math.pow(event.deltaX, 2)) * sign(event.deltaY) * -factor;
		self._state.zoomDelta += delta;
		if (Math.abs(self._state.zoomDelta) > DELTA_THRESHOLD) {
			var direction = delta > 0 ? 1 : -1;
			var currentLinearZoomLevel = Math.log(canvas.zoom()) / Math.log(10);
			var stepSize = getStepSize(RANGE, NUM_STEPS * 2);
			var newLinearZoomLevel = Math.round(currentLinearZoomLevel / stepSize) * stepSize;
			newLinearZoomLevel += stepSize * direction;
			var newLogZoomLevel = Math.pow(10, newLinearZoomLevel);
			canvas.zoom(cap(RANGE, newLogZoomLevel), diagramPoint);
			self._state.zoomDelta = 0;
			var diagramPoint = mapMousePositionToDiagramPoint({
				x: event.clientX - self._state._svgClientRect.left,
				y: event.clientY - self._state._svgClientRect.top
			}, self._svg, self._lastViewbox);
			setViewboxCenteredAroundPoint(diagramPoint, self._canvas);
			self._update();
		}
	});
	event.bind(this._toggle, "click", function(event) {
		event.preventDefault();
		event.stopPropagation();
		self.toggle();
	});
	eventBus.on(["shape.added", "connection.added"], function(context) {
		if (!self.isOpen()) {
			self._dirty = true;
			return;
		}
		self._addElement(context.element);
		self._scheduleUpdate();
	});
	eventBus.on(["shape.removed", "connection.removed"], function(context) {
		if (!self.isOpen()) {
			self._dirty = true;
			return;
		}
		self._removeElement(context.element);
		self._scheduleUpdate();
	});
	eventBus.on("elements.changed", LOW_PRIORITY$2, function(context) {
		if (!self.isOpen()) {
			self._dirty = true;
			return;
		}
		context.elements.forEach(function(element) {
			self._updateElement(element);
		});
		self._scheduleUpdate();
	});
	eventBus.on("element.updateId", function(context) {
		var element = context.element, newId = context.newId;
		self._updateElementId(element, newId);
	});
	eventBus.on("canvas.viewbox.changed", function() {
		if (!self._state.isDragging) self._update();
	});
	eventBus.on("canvas.resized", function() {
		if (document.body.contains(self._parent)) {
			if (!self._state.isDragging) self._update();
			self._state._svgClientRect = self._svg.getBoundingClientRect();
		}
	});
	eventBus.on(["root.set", "plane.set"], function(event) {
		if (!self.isOpen()) {
			self._dirty = true;
			return;
		}
		self._clear();
		(event.element || event.plane.rootElement).children.forEach(function(el) {
			self._addElement(el);
		});
		self._update();
	});
	eventBus.on("diagram.destroy", function() {
		if (self._updateTimeout) {
			clearTimeout(self._updateTimeout);
			self._updateTimeout = null;
		}
	});
}
Minimap.$inject = [
	"config.minimap",
	"injector",
	"eventBus",
	"canvas",
	"elementRegistry"
];
Minimap.prototype._init = function() {
	var container = this._canvas.getContainer();
	var parent = this._parent = document.createElement("div");
	classes(parent).add("djs-minimap").add("bio-theme-parent");
	container.appendChild(parent);
	var toggle = this._toggle = document.createElement("button");
	classes(toggle).add("toggle");
	attr$1(toggle, "type", "button");
	parent.appendChild(toggle);
	var map = this._map = document.createElement("div");
	classes(map).add("map");
	parent.appendChild(map);
	var svg = this._svg = create("svg");
	attr(svg, {
		width: "100%",
		height: "100%"
	});
	append(map, svg);
	var elementsGroup = this._elementsGroup = create("g");
	append(svg, elementsGroup);
	var viewportGroup = this._viewportGroup = create("g");
	append(svg, viewportGroup);
	var viewport = this._viewport = create("rect");
	classes$1(viewport).add("viewport");
	append(viewportGroup, viewport);
	event.bind(parent, "mousedown", function(event) {
		event.stopPropagation();
	});
	var viewportDom = this._viewportDom = document.createElement("div");
	classes(viewportDom).add("viewport-dom");
	this._parent.appendChild(viewportDom);
	var overlay = this._overlay = document.createElement("div");
	classes(overlay).add("overlay");
	this._parent.appendChild(overlay);
};
Minimap.prototype._scheduleUpdate = function() {
	var self = this;
	if (!this.isOpen()) return;
	var debounceDelay = isNumber(this._config.debounceDelay) ? this._config.debounceDelay : DEFAULT_DEBOUNCE_DELAY;
	var debounceSkipDelay = isNumber(this._config.debounceSkipDelay) ? this._config.debounceSkipDelay : DEFAULT_DEBOUNCE_SKIP_DELAY;
	var now = Date.now();
	if (this._firstDebounceTime && now - this._firstDebounceTime >= debounceSkipDelay) {
		this._update();
		return;
	}
	if (this._updateTimeout) clearTimeout(this._updateTimeout);
	this._firstDebounceTime = this._firstDebounceTime || now;
	this._updateTimeout = setTimeout(function() {
		self._update();
	}, debounceDelay);
};
Minimap.prototype._rebuild = function() {
	this._clear();
	var canvas = this._canvas;
	var root = canvas.getRootElement && canvas.getRootElement();
	if (root && root.children) {
		var self = this;
		root.children.forEach(function(element) {
			self._addElement(element);
		});
	}
};
Minimap.prototype._update = function() {
	if (!this.isOpen()) return;
	if (this._updateTimeout) {
		clearTimeout(this._updateTimeout);
		this._updateTimeout = null;
	}
	this._firstDebounceTime = null;
	var viewbox = this._canvas.viewbox(), innerViewbox = viewbox.inner, outerViewbox = viewbox.outer;
	if (!validViewbox(viewbox)) return;
	var x, y, width, height;
	var widthDifference = outerViewbox.width - innerViewbox.width, heightDifference = outerViewbox.height - innerViewbox.height;
	if (innerViewbox.width < outerViewbox.width) {
		x = innerViewbox.x - widthDifference / 2;
		width = outerViewbox.width;
		if (innerViewbox.x + innerViewbox.width < outerViewbox.width) x = Math.min(0, innerViewbox.x);
	} else {
		x = innerViewbox.x;
		width = innerViewbox.width;
	}
	if (innerViewbox.height < outerViewbox.height) {
		y = innerViewbox.y - heightDifference / 2;
		height = outerViewbox.height;
		if (innerViewbox.y + innerViewbox.height < outerViewbox.height) y = Math.min(0, innerViewbox.y);
	} else {
		y = innerViewbox.y;
		height = innerViewbox.height;
	}
	x = x - MINIMAP_VIEWBOX_PADDING;
	y = y - MINIMAP_VIEWBOX_PADDING;
	width = width + MINIMAP_VIEWBOX_PADDING * 2;
	height = height + MINIMAP_VIEWBOX_PADDING * 2;
	this._lastViewbox = {
		x,
		y,
		width,
		height
	};
	attr(this._svg, { viewBox: x + ", " + y + ", " + width + ", " + height });
	attr(this._viewport, {
		x: viewbox.x,
		y: viewbox.y,
		width: viewbox.width,
		height: viewbox.height
	});
	var parentClientRect = this._state._parentClientRect = this._parent.getBoundingClientRect();
	var viewportClientRect = this._viewport.getBoundingClientRect();
	var withoutParentOffset = {
		top: viewportClientRect.top - parentClientRect.top,
		left: viewportClientRect.left - parentClientRect.left,
		width: viewportClientRect.width,
		height: viewportClientRect.height
	};
	assign(this._viewportDom.style, {
		top: withoutParentOffset.top + "px",
		left: withoutParentOffset.left + "px",
		width: withoutParentOffset.width + "px",
		height: withoutParentOffset.height + "px"
	});
	var clipPath = getOverlayClipPath(parentClientRect, withoutParentOffset);
	assign(this._overlay.style, { clipPath });
};
Minimap.prototype.open = function() {
	assign(this._state, { isOpen: true });
	classes(this._parent).add("open");
	var translate = this._injector.get("translate", false) || function(s) {
		return s;
	};
	attr$1(this._toggle, "title", translate("Close minimap"));
	attr$1(this._toggle, "aria-expanded", "true");
	if (this._dirty) {
		this._rebuild();
		this._dirty = false;
	}
	this._update();
	this._eventBus.fire("minimap.toggle", { open: true });
};
Minimap.prototype.close = function() {
	assign(this._state, { isOpen: false });
	classes(this._parent).remove("open");
	var translate = this._injector.get("translate", false) || function(s) {
		return s;
	};
	attr$1(this._toggle, "title", translate("Open minimap"));
	attr$1(this._toggle, "aria-expanded", "false");
	this._eventBus.fire("minimap.toggle", { open: false });
};
Minimap.prototype.toggle = function(open) {
	var currentOpen = this.isOpen();
	if (typeof open === "undefined") open = !currentOpen;
	if (open == currentOpen) return;
	if (open) this.open();
	else this.close();
};
Minimap.prototype.isOpen = function() {
	return this._state.isOpen;
};
Minimap.prototype._updateElement = function(element) {
	try {
		if (element.parent !== void 0 && element.parent !== null) {
			this._removeElement(element);
			this._addElement(element);
		}
	} catch (error) {
		console.warn("Minimap#_updateElement errored", error);
	}
};
Minimap.prototype._updateElementId = function(element, newId) {
	try {
		var elementGfx = query("#" + escapeCSS(this._prefixId(element.id)), this._elementsGroup);
		if (elementGfx) elementGfx.id = this._prefixId(newId);
	} catch (error) {
		console.warn("Minimap#_updateElementId errored", error);
	}
};
Minimap.prototype.isOnActivePlane = function(element) {
	var canvas = this._canvas;
	if (canvas.findRoot) return canvas.findRoot(element) === canvas.getRootElement();
	if (canvas.findPlane) return canvas.findPlane(element) === canvas.getActivePlane();
	return true;
};
Minimap.prototype._addElement = function(element) {
	var self = this;
	this._removeElement(element);
	if (!this.isOnActivePlane(element)) return;
	if (element.hidden) return;
	var parent, x, y;
	var newElementGfx = this._createElement(element);
	var newElementParentGfx = query("#" + escapeCSS(this._prefixId(element.parent.id)), this._elementsGroup);
	if (newElementGfx) {
		var index = getIndexOfChildInParent(element);
		if (index !== -1) {
			if (newElementParentGfx) insertChildAtIndex(newElementGfx, newElementParentGfx, index);
			else this._elementsGroup.appendChild(newElementGfx);
		} else this._elementsGroup.appendChild(newElementGfx);
		if (isConnection(element)) {
			parent = element.parent;
			x = 0;
			y = 0;
			if (typeof parent.x !== "undefined" && typeof parent.y !== "undefined") {
				x = -parent.x;
				y = -parent.y;
			}
			attr(newElementGfx, { transform: "translate(" + x + " " + y + ")" });
		} else {
			x = element.x;
			y = element.y;
			if (newElementParentGfx) {
				parent = element.parent;
				x -= parent.x;
				y -= parent.y;
			}
			attr(newElementGfx, { transform: "translate(" + x + " " + y + ")" });
		}
		if (element.children && element.children.length) element.children.forEach(function(child) {
			self._addElement(child);
		});
		return newElementGfx;
	}
};
Minimap.prototype._removeElement = function(element) {
	var elementGfx = this._svg.getElementById(this._prefixId(element.id));
	if (elementGfx) remove$2(elementGfx);
};
Minimap.prototype._createElement = function(element) {
	var gfx = this._elementRegistry.getGraphics(element), visual;
	if (gfx) {
		visual = getVisual(gfx);
		if (visual) {
			var elementGfx = sanitize(clone(visual));
			attr(elementGfx, { id: this._prefixId(element.id) });
			return elementGfx;
		}
	}
};
Minimap.prototype._clear = function() {
	clear(this._elementsGroup);
};
Minimap.prototype._prefixId = function(id) {
	return "djs-minimap-" + id + "-" + this._minimapId;
};
function isConnection(element) {
	return element.waypoints;
}
function getOffsetViewport(diagramPoint, viewbox) {
	var viewboxCenter = {
		x: viewbox.x + viewbox.width / 2,
		y: viewbox.y + viewbox.height / 2
	};
	return {
		x: diagramPoint.x - viewboxCenter.x,
		y: diagramPoint.y - viewboxCenter.y
	};
}
function mapMousePositionToDiagramPoint(position, svg, lastViewbox) {
	var boundingClientRect = svg.getBoundingClientRect();
	var bBox = fitAspectRatio(lastViewbox, boundingClientRect.width / boundingClientRect.height);
	return {
		x: map(position.x, 0, boundingClientRect.width, bBox.x, bBox.x + bBox.width),
		y: map(position.y, 0, boundingClientRect.height, bBox.y, bBox.y + bBox.height)
	};
}
function setViewboxCenteredAroundPoint(point, canvas) {
	var cachedViewbox = canvas.viewbox(), cachedViewboxWidth = cachedViewbox.width, cachedViewboxHeight = cachedViewbox.height;
	canvas.viewbox({
		x: point.x - cachedViewboxWidth / 2,
		y: point.y - cachedViewboxHeight / 2,
		width: cachedViewboxWidth,
		height: cachedViewboxHeight
	});
}
function fitAspectRatio(bounds, targetAspectRatio) {
	var aspectRatio = bounds.width / bounds.height;
	var newBounds = assign({}, {
		x: bounds.x,
		y: bounds.y,
		width: bounds.width,
		height: bounds.height
	});
	if (aspectRatio > targetAspectRatio) {
		var height = newBounds.width * (1 / targetAspectRatio), y = newBounds.y - (height - newBounds.height) / 2;
		assign(newBounds, {
			y,
			height
		});
	} else if (aspectRatio < targetAspectRatio) {
		var width = newBounds.height * targetAspectRatio, x = newBounds.x - (width - newBounds.width) / 2;
		assign(newBounds, {
			x,
			width
		});
	}
	return newBounds;
}
function map(x, inMin, inMax, outMin, outMax) {
	var inRange = inMax - inMin, outRange = outMax - outMin;
	return (x - inMin) * outRange / inRange + outMin;
}
function getIndexOfChildInParent(element) {
	var parent = element.parent;
	if (!parent || !parent.children) return -1;
	return parent.children.indexOf(element);
}
function insertChildAtIndex(childGfx, parentGfx, index) {
	var childAtIndex = getMinimapChildElements(parentGfx)[index];
	if (childAtIndex) parentGfx.insertBefore(childGfx, childAtIndex);
	else parentGfx.appendChild(childGfx);
}
function getMinimapChildElements(parentGfx) {
	return Array.from(parentGfx.childNodes).filter(function(node) {
		return node.id;
	});
}
function isZeroDimensional(clientRect) {
	return clientRect.width === 0 && clientRect.height === 0;
}
function isPointInside(point, rect) {
	return point.x > rect.left && point.x < rect.left + rect.width && point.y > rect.top && point.y < rect.top + rect.height;
}
var sign = Math.sign || function(n) {
	return n >= 0 ? 1 : -1;
};
function getStepSize(range, steps) {
	var minLinearRange = Math.log(range.min) / Math.log(10), maxLinearRange = Math.log(range.max) / Math.log(10);
	return (Math.abs(minLinearRange) + Math.abs(maxLinearRange)) / steps;
}
function cap(range, scale) {
	return Math.max(range.min, Math.min(range.max, scale));
}
function getOverlayClipPath(outer, inner) {
	return "polygon(" + [
		toCoordinatesString(inner.left, inner.top),
		toCoordinatesString(inner.left + inner.width, inner.top),
		toCoordinatesString(inner.left + inner.width, inner.top + inner.height),
		toCoordinatesString(inner.left, inner.top + inner.height),
		toCoordinatesString(inner.left, outer.height),
		toCoordinatesString(outer.width, outer.height),
		toCoordinatesString(outer.width, 0),
		toCoordinatesString(0, 0),
		toCoordinatesString(0, outer.height),
		toCoordinatesString(inner.left, outer.height)
	].join(", ") + ")";
}
function toCoordinatesString(x, y) {
	return x + "px " + y + "px";
}
function validViewbox(viewBox) {
	return every(viewBox, function(value) {
		if (isObject$3(value)) return validViewbox(value);
		return isNumber(value) && isFinite(value);
	});
}
function getPoint(event) {
	if (event.center) return event.center;
	return {
		x: event.clientX,
		y: event.clientY
	};
}
function sanitize(gfx) {
	all("[id]", gfx).forEach(function(element) {
		element.remove();
	});
	return gfx;
}
var index = {
	__init__: ["minimap"],
	minimap: ["type", Minimap]
};
// ../../packages/bpmn-modeler/src/minimap/adapter/in/minimapToggleTool.ts
var BEFORE_THE_CORNERS = 0;
var VIEW_TOOLS_FIRST = 10;
var MinimapToggleTool = class {
	constructor(eventBus, canvas, injector) {
		const island = injector.get(BOTTOM_RIGHT_CORNER, false);
		if (!island) return;
		eventBus.on("diagram.init", BEFORE_THE_CORNERS, () => {
			const toggle = canvas.getContainer().querySelector(":scope > .djs-minimap > .toggle");
			if (!toggle) return;
			toggle.classList.add("modeler-island-button");
			toggle.append(islandIcon(MAP));
			const nameFromTitle = () => {
				const name = toggle.getAttribute("title");
				if (name === null) return;
				toggle.setAttribute("aria-label", name);
				toggle.dataset.tooltip = name;
				toggle.removeAttribute("title");
			};
			nameFromTitle();
			eventBus.on("minimap.toggle", () => {
				nameFromTitle();
				toggle.dispatchEvent(new MouseEvent("mouseout", { bubbles: true }));
			});
			toggle.addEventListener("click", (event) => {
				if (event.detail > 0) canvas.focus();
			});
			island.addTool(toggle, VIEW_TOOLS_FIRST);
		});
	}
};
_defineProperty(MinimapToggleTool, "$inject", [
	"eventBus",
	"canvas",
	"injector"
]);
var MinimapToggleToolModule = {
	__init__: ["minimapToggleTool"],
	minimapToggleTool: ["type", MinimapToggleTool]
};
// ../../packages/bpmn-modeler/src/minimap/adapter/in/minimapFeature.ts
function minimap({ open } = {}) {
	return {
		id: "minimap",
		modules: [index, MinimapToggleToolModule],
		...open !== void 0 && { config: { minimap: { open } } }
	};
}
// ../../libs/properties-panel/src/render/applyReadonly.ts
function disableEntries(entries) {
	if (!Array.isArray(entries)) return;
	for (const entry of entries) if (entry) entry.disabled = true;
}
function applyReadonly(groups) {
	for (const group of groups) {
		if (!group) continue;
		delete group.add;
		disableEntries(group.entries);
		if (Array.isArray(group.items)) for (const item of group.items) {
			if (!item) continue;
			delete item.remove;
			disableEntries(item.entries);
		}
	}
	return groups;
}
// ../../libs/properties-panel/src/viewState/panelShownElement.ts
function singleElementId(element) {
	const id = element && !Array.isArray(element) ? element.id : void 0;
	return typeof id === "string" ? id : void 0;
}
var PanelShownElement = class {
	constructor(eventBus) {
		eventBus.on("propertiesPanel.updated", ({ element }) => {
			this.shown = singleElementId(element);
		});
		eventBus.on("root.added", ({ element }) => {
			if (this.shown === void 0 && !element?.isImplicit) this.shown = singleElementId(element);
		});
	}
	get elementId() {
		return this.shown;
	}
};
// ../../libs/properties-panel/src/viewState/panelViewState.ts
var ARROW = ".bio-properties-panel-arrow";
var COLLAPSIBLE_ENTRY = ".bio-properties-panel-collapsible-entry";
var COLLAPSIBLE_HEADER = ".bio-properties-panel-collapsible-entry-header";
function entry(id) {
	return `${COLLAPSIBLE_ENTRY}[data-entry-id="${CSS.escape(id)}"]`;
}
function entryToggle(id) {
	return `${entry(id)} > ${COLLAPSIBLE_HEADER} > ${ARROW}`;
}
function groupToggle(id) {
	return `[data-group-id="${CSS.escape(id)}"] > .bio-properties-panel-group-header ${ARROW}`;
}
function focusTargetsOf(container, focused) {
	if (!(focused instanceof HTMLElement) || !container.contains(focused)) return [];
	const targets = [];
	if (focused.id) targets.push(`#${CSS.escape(focused.id)}`);
	const entryId = focused.closest(COLLAPSIBLE_ENTRY)?.getAttribute("data-entry-id");
	if (entryId) targets.push(entryToggle(entryId));
	const groupId = focused.closest("[data-group-id]")?.getAttribute("data-group-id");
	if (groupId) targets.push(groupToggle(groupId));
	return targets;
}
function readOpenListItems(container) {
	return [...container.querySelectorAll(`${COLLAPSIBLE_ENTRY}.open[data-entry-id]`)].map((open) => open.getAttribute("data-entry-id"));
}
function openListItem(closed) {
	closed.querySelector(`:scope > ${COLLAPSIBLE_HEADER}`)?.click();
}
function reopenListItems(container, ids) {
	for (const id of ids) container.querySelectorAll(`${entry(id)}:not(.open)`).forEach(openListItem);
}
function isInClosedListItem(node) {
	for (let item = node.closest(COLLAPSIBLE_ENTRY); item; item = item.parentElement?.closest(COLLAPSIBLE_ENTRY) ?? null) if (!item.classList.contains("open")) return true;
	return false;
}
function readPanelViewState(container) {
	return {
		openEntryIds: readOpenListItems(container),
		focusTargets: focusTargetsOf(container, container.ownerDocument.activeElement)
	};
}
function restorePanelViewState(container, state) {
	reopenListItems(container, state.openEntryIds);
	if (state.focusTargets.length === 0) return;
	const document = container.ownerDocument;
	for (const selector of state.focusTargets) {
		const target = container.querySelector(selector);
		target?.focus();
		if (target && document.activeElement === target) return;
	}
	container.focus();
}
function droppedViewAfter(dropped, now, container) {
	if (now.focusTargets.length > 0) return {
		...dropped,
		focusTargets: now.focusTargets
	};
	const document = container.ownerDocument;
	return document.activeElement === null || document.activeElement === document.body ? dropped : {
		...dropped,
		focusTargets: []
	};
}
// ../../libs/properties-panel/src/customGroups/CustomGroupsRegistry.ts
var _CustomGroupsRegistry;
var CustomGroupsRegistry = class {
	constructor(eventBus) {
		this.eventBus = eventBus;
		this.ids = new Set();
	}
	registerGroups(ids) {
		for (const id of ids) this.ids.add(id);
		this.eventBus.fire("propertiesPanel.providersChanged");
	}
	has(id) {
		return this.ids.has(id);
	}
	getIds() {
		return [...this.ids];
	}
};
_CustomGroupsRegistry = CustomGroupsRegistry;
_CustomGroupsRegistry.$inject = ["eventBus"];
var CustomGroupsModule = {
	__init__: ["customPropertiesGroups"],
	customPropertiesGroups: ["type", CustomGroupsRegistry]
};
// ../../libs/properties-panel/src/upstreamInternals/panelRendererInternals.ts
function shapeChanged(expected) {
	return new Error(`properties panel renderer internal shape changed: expected ${expected}. Update the properties panel's panelRendererInternals.ts and its shape test.`);
}
function readRemountablePanel(renderer) {
	const panel = renderer ?? {};
	const { _render: renderPanel, _destroy: destroy, _container: container } = panel;
	if (typeof renderPanel !== "function") throw shapeChanged("`propertiesPanel._render` to be a function");
	if (typeof destroy !== "function") throw shapeChanged("`propertiesPanel._destroy` to be a function");
	if (!("_layoutConfig" in panel)) throw shapeChanged("`propertiesPanel._layoutConfig` to be an own field");
	if (!(container instanceof HTMLElement)) throw shapeChanged("`propertiesPanel._container` to be an element");
	return {
		container,
		keepLayout: (layout) => {
			panel._layoutConfig = layout;
		},
		remount: (element) => {
			R(null, container);
			renderPanel.call(panel, element);
		},
		unmount: () => destroy.call(panel)
	};
}
// ../../libs/properties-panel/src/editingLock/inertWhileLocked.ts
var HEADER_ACTIONS = ":scope > .bio-properties-panel-group-header > .bio-properties-panel-group-header-buttons > :not(.bio-properties-panel-arrow, .bio-properties-panel-dot)";
var wrappers = new WeakSet();
function inertWrapperFactory(markInert) {
	const cache = new WeakMap();
	return (component) => {
		if (wrappers.has(component)) return component;
		let wrapper = cache.get(component);
		if (!wrapper) {
			wrapper = class InertWhileLocked extends C {
				componentDidMount() {
					if (this.base instanceof Element) markInert(this.base);
				}
				componentDidUpdate() {
					if (this.base instanceof Element) markInert(this.base);
				}
				render(props) {
					return k(component, props);
				}
			};
			cache.set(component, wrapper);
			wrappers.add(wrapper);
		}
		return wrapper;
	};
}
var inertEntry = inertWrapperFactory((root) => root.setAttribute("inert", ""));
var inertHeaderActions = inertWrapperFactory((root) => {
	for (const action of root.querySelectorAll(HEADER_ACTIONS)) action.setAttribute("inert", "");
});
function makeInert(entries) {
	for (const entry of entries ?? []) if (typeof entry?.component === "function") entry.component = inertEntry(entry.component);
}
function makeEntriesInert(groups) {
	for (const group of groups) {
		makeInert(group?.entries);
		for (const item of group?.items ?? []) makeInert(item?.entries);
	}
	return groups;
}
function makeHeaderActionsInert(groups) {
	for (const group of groups) if (typeof group?.component === "function") group.component = inertHeaderActions(group.component);
	return groups;
}
// ../../libs/properties-panel/src/editingLock/panelViewMemory.ts
var VIEW_CAPTURE_PRIORITY = 2e4;
var PanelViewMemory = class {
	constructor(eventBus, container) {
		this.container = container;
		eventBus.on("import.done", VIEW_CAPTURE_PRIORITY, ({ error }) => {
			this.beforeFailedImport = error ? readPanelViewState(container) : void 0;
		});
		eventBus.on("selection.changed", () => {
			this.beforeFailedImport = void 0;
		});
		eventBus.on(EDITING_LOCK_CHANGED, VIEW_CAPTURE_PRIORITY, () => {
			const now = readPanelViewState(container);
			this.beforeLockChange = this.beforeFailedImport ? droppedViewAfter(this.beforeFailedImport, now, container) : now;
			this.beforeFailedImport = void 0;
		});
	}
	takeViewBeforeLockChange() {
		const view = this.beforeLockChange ?? readPanelViewState(this.container);
		this.beforeLockChange = void 0;
		return view;
	}
};
// ../../libs/properties-panel/src/editingLock/EditingLockProvider.ts
var _EditingLockProvider;
var PANEL_ENTRIES_IGNORE_DISABLED = "propertiesPanelEntriesIgnoreDisabled";
var EDITING_LOCK_PRIORITY = 5;
var EditingLockProvider = class {
	constructor(propertiesPanel, eventBus, injector) {
		this.injector = injector;
		this.remounted = false;
		this.lock = injector.get(EDITING_LOCK_SERVICE, false);
		this.entriesIgnoreDisabled = injector.get(PANEL_ENTRIES_IGNORE_DISABLED, false) === true;
		if (!this.lock) return;
		propertiesPanel.registerProvider(EDITING_LOCK_PRIORITY, this);
		const panel = readRemountablePanel(propertiesPanel);
		eventBus.on("propertiesPanel.layoutChanged", (event) => panel.keepLayout(event.layout));
		const views = new PanelViewMemory(eventBus, panel.container);
		eventBus.on(EDITING_LOCK_CHANGED, () => this.remount(panel, views));
		eventBus.on("diagram.destroy", () => {
			if (this.remounted) panel.unmount();
		});
	}
	getGroups(_element) {
		return (groups) => {
			if (!this.lock?.isLocked()) return groups;
			makeHeaderActionsInert(applyReadonly(groups));
			return this.entriesIgnoreDisabled ? makeEntriesInert(groups) : groups;
		};
	}
	remount(panel, views) {
		this.remounted = true;
		const selected = (this.injector.get("selection", false)?.get() ?? []).map((element) => element.labelTarget ?? element);
		const view = views.takeViewBeforeLockChange();
		try {
			panel.remount(selected.length === 0 ? void 0 : selected.length === 1 ? selected[0] : selected);
			restorePanelViewState(panel.container, view);
		} catch (error) {
			console.error("Unable to draw the properties panel for the editing lock", error);
		}
	}
};
_EditingLockProvider = EditingLockProvider;
_EditingLockProvider.$inject = [
	"propertiesPanel",
	"eventBus",
	"injector"
];
var EditingLockPanelModule = {
	__init__: ["propertiesPanelEditingLock"],
	propertiesPanelEditingLock: ["type", EditingLockProvider]
};
// ../../libs/properties-panel/src/modeFilter/engineGroupData.ts
var NEUTRAL_GROUP_IDS = [
	"general",
	"documentation",
	"compensation",
	"error",
	"link",
	"message",
	"multiInstance",
	"adHocCompletion",
	"signal",
	"escalation",
	"timer"
];
var ENGINE_APPENDED_ENTRY_IDS = {
	general: ["versionTag"],
	error: [
		"errorMessage",
		"errorCodeVariable",
		"errorMessageVariable"
	],
	escalation: ["escalationCodeVariable"]
};
var ENGINE_REPLACED_GROUP_IDS = ["timer", "multiInstance"];
var CAMUNDA_PLATFORM_GROUP_PREFIX = "CamundaPlatform__";
var ELEMENT_TEMPLATES_GROUP_PREFIX = "ElementTemplates__";
var ZEEBE_GROUP_PREFIX = "Zeebe__";
var BARE_ZEEBE_GROUP_IDS = new Set([
	"activeElements",
	"adHocSubProcessImplementation",
	"assignmentDefinition",
	"businessId",
	"businessRuleImplementation",
	"calledDecision",
	"calledElement",
	"condition",
	"form",
	"headers",
	"inputPropagation",
	"inputs",
	"jobPriorityDefinition",
	"outputCollection",
	"outputPropagation",
	"outputs",
	"script",
	"scriptImplementation",
	"taskDefinition",
	"userTaskImplementation"
]);
function isEngineGroupId(id) {
	return id.startsWith(CAMUNDA_PLATFORM_GROUP_PREFIX) || id.startsWith(ZEEBE_GROUP_PREFIX) || id.startsWith(ELEMENT_TEMPLATES_GROUP_PREFIX) || BARE_ZEEBE_GROUP_IDS.has(id);
}
function hasEngineGroups(groupIds) {
	return groupIds.some(isEngineGroupId);
}
// ../../libs/properties-panel/src/modeFilter/ModeFilterProvider.ts
var _ModeFilterProvider;
var MODE_FILTER_PRIORITY = 10;
var NEUTRAL_GROUP_ID_SET = new Set(NEUTRAL_GROUP_IDS);
var REPLACED_GROUP_ID_SET = new Set(ENGINE_REPLACED_GROUP_IDS);
function isEmptyGroup(group) {
	const entries = Array.isArray(group.entries) ? group.entries : [];
	const items = Array.isArray(group.items) ? group.items : [];
	return entries.length === 0 && items.length === 0;
}
var ModeFilterProvider = class {
	constructor(propertiesPanel, eventBus, injector) {
		this.eventBus = eventBus;
		this.injector = injector;
		const surfaceMode = injector.get(SURFACE_MODE_SERVICE, false);
		if (surfaceMode) {
			this.mode = surfaceMode.get();
			eventBus.on(SURFACE_MODE_CHANGED, (event) => {
				this.setMode(event.mode);
			});
		} else this.mode = parseEditableMode(injector.get("config.propertiesPanelMode", false));
		propertiesPanel.registerProvider(MODE_FILTER_PRIORITY, this);
	}
	getMode() {
		return this.mode;
	}
	setMode(mode) {
		if (mode === this.mode) return;
		this.mode = mode;
		this.eventBus.fire("propertiesPanel.providersChanged");
	}
	getGroups(_element) {
		return (groups) => {
			if (surfaceModeSupports(this.mode, "engineProperties")) return groups;
			return this.filterDesignGroups(groups);
		};
	}
	customGroupIds() {
		const registry = this.injector.get("customPropertiesGroups", false);
		return registry ? new Set(registry.getIds()) : new Set();
	}
	filterDesignGroups(groups) {
		const custom = this.customGroupIds();
		const enginePresent = hasEngineGroups(groups.map((group) => group?.id));
		const kept = [];
		for (const group of groups) {
			if (!group) continue;
			const id = group.id;
			const isNeutral = NEUTRAL_GROUP_ID_SET.has(id);
			if (!isNeutral && !custom.has(id)) continue;
			if (enginePresent && REPLACED_GROUP_ID_SET.has(id)) continue;
			const appended = ENGINE_APPENDED_ENTRY_IDS[id];
			if (appended && Array.isArray(group.entries)) {
				const excluded = new Set(appended);
				group.entries = group.entries.filter((entry) => !entry || !excluded.has(entry.id));
			}
			if (isNeutral && isEmptyGroup(group)) continue;
			kept.push(group);
		}
		return kept;
	}
};
_ModeFilterProvider = ModeFilterProvider;
_ModeFilterProvider.$inject = [
	"propertiesPanel",
	"eventBus",
	"injector"
];
var ModeFilterModule = {
	__init__: ["propertiesPanelModeFilter"],
	propertiesPanelModeFilter: ["type", ModeFilterProvider]
};
// ../../libs/properties-panel/src/viewState/listItemsAcrossImport.ts
function listItemsAtClear(shownElementId, openEntryIds, notYetReopened) {
	if (shownElementId === void 0) return;
	const pending = notYetReopened?.elementId === shownElementId ? notYetReopened.entryIds : [];
	const entryIds = [...new Set([...openEntryIds, ...pending])];
	return entryIds.length > 0 ? {
		elementId: shownElementId,
		entryIds
	} : void 0;
}
function listItemsOnPanelUpdate(kept, update) {
	if (!update.importDone) return { kind: "wait" };
	if (update.elementId === kept.elementId) return {
		kind: "reopen",
		entryIds: kept.entryIds
	};
	return update.isRoot ? { kind: "wait" } : { kind: "forget" };
}
// ../../libs/properties-panel/src/viewState/panelListItemsCarry.ts
var _PanelListItemsCarry;
var CLEAR_PRIORITY = 2500;
var IMPORT_DONE_PRIORITY = 1500;
function isRoot(element) {
	return !!element && !Array.isArray(element) && !element.parent;
}
var PanelListItemsCarry = class {
	constructor(eventBus, propertiesPanel) {
		this.importDone = false;
		const { container } = readRemountablePanel(propertiesPanel);
		this.shown = new PanelShownElement(eventBus);
		eventBus.on("diagram.clear", CLEAR_PRIORITY, () => this.keep(container));
		eventBus.on("import.done", IMPORT_DONE_PRIORITY, () => {
			this.importDone = true;
		});
		eventBus.on("propertiesPanel.updated", ({ element }) => this.panelShows(element, container));
		eventBus.on("diagram.destroy", () => {
			this.unschedule();
			this.kept = void 0;
		});
	}
	keep(container) {
		const notYetReopened = this.scheduled?.items;
		this.unschedule();
		this.importDone = false;
		this.kept = listItemsAtClear(this.shown.elementId, readOpenListItems(container), notYetReopened);
	}
	panelShows(element, container) {
		if (!this.kept) return;
		const items = this.kept;
		const step = listItemsOnPanelUpdate(items, {
			elementId: singleElementId(element),
			isRoot: isRoot(element),
			importDone: this.importDone
		});
		if (step.kind === "wait") return;
		this.kept = void 0;
		if (step.kind === "reopen") {
			const timer = window.setTimeout(() => {
				this.scheduled = void 0;
				reopenListItems(container, step.entryIds);
			}, 0);
			this.scheduled = {
				items,
				timer
			};
		}
	}
	unschedule() {
		if (this.scheduled) {
			window.clearTimeout(this.scheduled.timer);
			this.scheduled = void 0;
		}
	}
};
_PanelListItemsCarry = PanelListItemsCarry;
_PanelListItemsCarry.$inject = ["eventBus", "propertiesPanel"];
var PanelListItemsCarryModule = {
	__init__: ["propertiesPanelListItemsCarry"],
	propertiesPanelListItemsCarry: ["type", PanelListItemsCarry]
};
// ../../packages/bpmn-modeler/src/propertiesPanel/adapter/in/propertiesPanelFeature.ts
function propertiesPanel({ parent, feelPopupContainer = parent, mode }) {
	return {
		id: "propertiesPanel",
		modules: [
			{ propertiesPanelRoot: ["value", parent] },
			ModeFilterModule,
			EditingLockPanelModule,
			PanelListItemsCarryModule,
			CustomGroupsModule
		],
		config: {
			propertiesPanel: {
				parent,
				feelPopupContainer
			},
			propertiesPanelMode: mode
		},
		requires: ["propertiesPanel"]
	};
}
// ../../packages/bpmn-modeler/src/tokenSimulation/domain/simulateTexts.ts
var SIMULATE_TEXTS = {
	start: "Simulate",
	stop: "Stop",
	tooltip: "Token simulation",
	controls: "Simulation",
	play: "Start at the start event",
	pause: "Pause",
	resume: "Resume",
	reset: "Reset",
	speed: "Speed",
	log: "Simulation log",
	closeLog: "Close",
	emptyLog: "Nothing yet. ▶ starts at the start event."
};
Object.values(SIMULATE_TEXTS);
// ../../packages/bpmn-modeler/src/tokenSimulation/adapter/in/simulateIsland.ts
var AFTER_THE_TOGGLE = 500;
var CORNER_ORDER$1 = 10;
var SimulateIsland = class {
	constructor(eventBus, canvas, translate, injector) {
		_defineProperty(this, "canvas", void 0);
		_defineProperty(this, "translate", void 0);
		_defineProperty(this, "injector", void 0);
		_defineProperty(this, "button", void 0);
		this.canvas = canvas;
		this.translate = translate;
		this.injector = injector;
		eventBus.on("diagram.init", AFTER_THE_TOGGLE, () => this.rehostToggle());
		eventBus.on("tokenSimulation.toggleMode", ({ active }) => this.showSimulating(active));
	}
	rehostToggle() {
		const corner = this.injector.get(BOTTOM_LEFT_CORNER, false);
		const toggle = this.canvas.getContainer().querySelector(":scope > .bts-toggle-mode");
		if (!corner || !toggle) return;
		const island = document.createElement("div");
		island.className = "modeler-island simulate-island";
		island.append(toggle);
		corner.add(island, CORNER_ORDER$1);
		this.button = toggle;
		toggle.classList.add("modeler-island-button", "modeler-simulate");
		toggle.setAttribute("role", "button");
		toggle.tabIndex = 0;
		toggle.setAttribute("aria-pressed", "false");
		toggle.dataset.tooltip = this.translate(SIMULATE_TEXTS.tooltip);
		const hasShortcut = Boolean(this.injector.get("editorActions", false));
		if (hasShortcut) {
			toggle.setAttribute("aria-keyshortcuts", "T");
			toggle.dataset.shortcut = "T";
		}
		toggle.append(this.label("simulate-start", PLAY, this.translate(SIMULATE_TEXTS.start)), this.label("simulate-stop", SQUARE, this.translate(SIMULATE_TEXTS.stop)));
		toggle.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === " " || hasShortcut && isPlainT(event)) {
				event.preventDefault();
				toggle.click();
			}
		});
		toggle.addEventListener("click", (event) => {
			if (event.detail > 0) this.canvas.focus();
		});
	}
	label(className, icon, text) {
		const label = document.createElement("span");
		label.className = className;
		const name = document.createElement("span");
		name.textContent = text;
		label.append(islandIcon(icon), name);
		return label;
	}
	showSimulating(active) {
		this.button?.setAttribute("aria-pressed", String(active));
	}
};
_defineProperty(SimulateIsland, "$inject", [
	"eventBus",
	"canvas",
	"translate",
	"injector"
]);
function isPlainT(event) {
	return event.key.toLowerCase() === "t" && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey;
}
var SimulateIslandModule = {
	__init__: ["simulateIsland"],
	simulateIsland: ["type", SimulateIsland]
};
// ../../packages/bpmn-modeler/src/tokenSimulation/domain/simulationTrail.ts
var NOT_A_STEP = /^bpmn:(SequenceFlow|MessageFlow|Process|Participant)$/;
var SimulationTrail = class SimulationTrail {
	constructor() {
		_defineProperty(this, "recorded", []);
		_defineProperty(this, "count", 0);
	}
	get steps() {
		return this.recorded;
	}
	record(trace, color) {
		if (!SimulationTrail.isStep(trace)) return false;
		const { element } = trace;
		this.count += 1;
		const step = {
			number: this.count,
			name: SimulationTrail.nameOf(element),
			kind: SimulationTrail.kindOf(element.type),
			color
		};
		this.recorded = [...this.recorded.slice(-499), step];
		return true;
	}
	clear() {
		this.recorded = [];
		this.count = 0;
	}
	static isStep({ action, element, parentScope }) {
		if (NOT_A_STEP.test(element.type)) return false;
		return action === "enter" || action === "signal" && Boolean(parentScope);
	}
	static nameOf(element) {
		const name = element.businessObject?.name;
		return typeof name === "string" && name.trim() ? name : element.id;
	}
	static kindOf(type) {
		if (type.endsWith("Event")) return "event";
		return type.endsWith("Gateway") ? "gateway" : "activity";
	}
};
// ../../packages/bpmn-modeler/src/tokenSimulation/adapter/in/simulationRun.ts
var SPEEDS$1 = [
	.5,
	1,
	2
];
var PROCESS_LEVEL = /^bpmn:(Process|Participant)$/;
var IMPLICIT_START = /^bpmn:(Task|\w+Task|SubProcess|CallActivity|Transaction)$/;
var REDRAWN = [
	"bpmnElement.added",
	"shape.remove",
	"connection.remove"
];
var SimulationRun = class SimulationRun {
	constructor(eventBus, injector) {
		_defineProperty(this, "injector", void 0);
		_defineProperty(this, "trail", new SimulationTrail());
		_defineProperty(this, "listeners", []);
		_defineProperty(this, "instances", []);
		_defineProperty(this, "active", false);
		_defineProperty(this, "running", false);
		_defineProperty(this, "paused", false);
		_defineProperty(this, "redrawn", false);
		_defineProperty(this, "speed", void 0);
		this.injector = injector;
		this.speed = this.service("animation")?.getAnimationSpeed() ?? 1;
		eventBus.on("tokenSimulation.toggleMode", ({ active }) => {
			this.active = active;
			this.redrawn = false;
			this.clearRun();
		});
		for (const event of REDRAWN) eventBus.on(event, () => {
			this.redrawn = this.active;
		});
		eventBus.on(DIAGRAM_PATCHED, () => {
			if (this.redrawn) this.restart();
		});
		eventBus.on("tokenSimulation.resetSimulation", () => this.clearRun());
		eventBus.on("tokenSimulation.playSimulation", () => this.update(() => this.paused = false));
		eventBus.on("tokenSimulation.pauseSimulation", () => this.update(() => this.paused = true));
		eventBus.on("tokenSimulation.animationSpeedChanged", ({ speed }) => this.update(() => this.speed = speed));
		eventBus.on("tokenSimulation.simulator.createScope", ({ scope }) => this.scopeCreated(scope));
		eventBus.on("tokenSimulation.simulator.destroyScope", () => this.update(() => this.updateRunning()));
		eventBus.on("tokenSimulation.simulator.trace", (trace) => this.update(() => {
			this.updateRunning();
			if (trace.element && trace.action) this.trail.record({
				action: trace.action,
				element: trace.element,
				parentScope: trace.parentScope
			}, SimulationRun.colorOf(trace.scope));
		}));
	}
	get state() {
		return {
			active: this.active,
			running: this.running,
			paused: this.paused,
			canReset: this.instances.length > 0,
			speed: this.speed,
			steps: this.trail.steps
		};
	}
	onChange(listener) {
		this.listeners.push(listener);
	}
	playPause() {
		if (this.running) this.service("pauseSimulation")?.toggle();
		else this.start();
	}
	reset() {
		this.service("resetSimulation")?.resetSimulation();
	}
	cycleSpeed() {
		const next = SPEEDS$1[(SPEEDS$1.indexOf(this.speed) + 1) % SPEEDS$1.length];
		this.service("animation")?.setAnimationSpeed(next);
	}
	restart() {
		const toggleMode = this.service("toggleMode");
		toggleMode?.toggleMode(false);
		toggleMode?.toggleMode(true);
	}
	start() {
		if (!this.active) this.service("toggleMode")?.toggleMode(true);
		const contextPads = this.service("contextPads");
		const scopeFilter = this.service("scopeFilter");
		for (const startEvent of this.startCandidates()) for (const handler of contextPads?.getHandlers(startEvent) ?? []) for (const pad of [handler.createContextPads(startEvent) ?? []].flat()) {
			const contexts = pad.contexts?.().filter((context) => scopeFilter?.isShown(context.scope) ?? true);
			if (pad.action && contexts?.length) {
				pad.action(contexts);
				return;
			}
		}
	}
	startCandidates() {
		const registry = this.service("elementRegistry");
		const atProcessLevel = (element) => PROCESS_LEVEL.test(element.parent?.type ?? "");
		const isPlain = (element) => !element.businessObject?.eventDefinitions?.length;
		const byPosition = (first, second) => (first.x ?? 0) - (second.x ?? 0);
		const startEvents = (registry?.filter((element) => element.type === "bpmn:StartEvent" && atProcessLevel(element)) ?? []).sort((first, second) => Number(isPlain(second)) - Number(isPlain(first)) || byPosition(first, second));
		if (startEvents.length) return startEvents;
		return (registry?.filter((element) => atProcessLevel(element) && IMPLICIT_START.test(element.type) && !element.incoming?.some((flow) => flow.type === "bpmn:SequenceFlow")) ?? []).sort(byPosition);
	}
	scopeCreated(scope) {
		if (scope.parent || scope.element?.type === "bpmn:MessageFlow") return;
		this.update(() => {
			this.instances.push(scope);
			this.running = true;
		});
	}
	updateRunning() {
		if (this.instances.length) this.running = this.instances.some((instance) => instance.running);
	}
	clearRun() {
		this.update(() => {
			this.instances = [];
			this.running = false;
			this.paused = false;
			this.trail.clear();
		});
	}
	update(change) {
		change();
		const state = this.state;
		this.listeners.forEach((listener) => listener(state));
	}
	service(name) {
		return this.injector.get(name, false);
	}
	static colorOf(scope) {
		for (let current = scope; current; current = current.parent ?? void 0) if (current.colors?.primary) return current.colors.primary;
		return null;
	}
};
_defineProperty(SimulationRun, "$inject", ["eventBus", "injector"]);
// ../../packages/bpmn-modeler/src/tokenSimulation/adapter/in/simulationControls.ts
var CORNER_ORDER = 15;
var ABOVE_THE_PLUGIN_KEYS = 10001;
var SVG = "http://www.w3.org/2000/svg";
var KIND_SHAPES = {
	event: ["circle", {
		cx: "12",
		cy: "12",
		r: "8"
	}],
	gateway: ["path", { d: "M12 3 21 12 12 21 3 12Z" }],
	activity: ["rect", {
		x: "3",
		y: "6",
		width: "18",
		height: "12",
		rx: "3"
	}]
};
var SimulationControls = class SimulationControls {
	constructor(run, canvas, translate, injector) {
		_defineProperty(this, "run", void 0);
		_defineProperty(this, "canvas", void 0);
		_defineProperty(this, "translate", void 0);
		_defineProperty(this, "toolbar", document.createElement("div"));
		_defineProperty(this, "play", void 0);
		_defineProperty(this, "reset", void 0);
		_defineProperty(this, "speed", void 0);
		_defineProperty(this, "logButton", void 0);
		_defineProperty(this, "log", document.createElement("section"));
		_defineProperty(this, "rows", document.createElement("div"));
		_defineProperty(this, "logOpen", false);
		_defineProperty(this, "hasKeys", void 0);
		this.run = run;
		this.canvas = canvas;
		this.translate = translate;
		this.hasKeys = Boolean(injector.get("editorActions", false));
		this.play = this.button("simulation-play", () => run.playPause());
		this.reset = this.button("simulation-reset", () => run.reset(), ROTATE_CCW, SIMULATE_TEXTS.reset, "R");
		this.speed = this.button("simulation-speed", () => run.cycleSpeed());
		this.speed.dataset.tooltip = translate(SIMULATE_TEXTS.speed);
		this.logButton = this.button("simulation-log-toggle", () => this.showLog(!this.logOpen), SCROLL_TEXT, SIMULATE_TEXTS.log, "L");
		this.buildToolbar();
		this.buildLog();
		const corner = injector.get(BOTTOM_LEFT_CORNER, false);
		if (corner) corner.add(this.toolbar, CORNER_ORDER);
		else canvas.getContainer().append(this.toolbar);
		canvas.getContainer().append(this.log);
		injector.get("keyboard", false)?.addListener(ABOVE_THE_PLUGIN_KEYS, ({ keyEvent }) => this.onKey(keyEvent));
		run.onChange((state) => this.render(state));
		this.render(run.state);
	}
	buildToolbar() {
		this.toolbar.className = "modeler-island simulation-controls";
		this.toolbar.setAttribute("role", "toolbar");
		this.toolbar.setAttribute("aria-label", this.translate(SIMULATE_TEXTS.controls));
		const divider = document.createElement("span");
		divider.className = "simulation-divider";
		this.toolbar.append(this.play, this.reset, this.speed, divider, this.logButton);
		this.toolbar.addEventListener("click", (event) => {
			if (event.detail > 0 && event.target.closest("button")) this.canvas.focus();
		});
	}
	buildLog() {
		this.log.className = "simulation-log";
		this.log.setAttribute("aria-label", this.translate(SIMULATE_TEXTS.log));
		const head = document.createElement("header");
		const title = document.createElement("span");
		title.textContent = this.translate(SIMULATE_TEXTS.log);
		const close = document.createElement("button");
		close.type = "button";
		close.className = "simulation-log-close";
		close.setAttribute("aria-label", this.translate(SIMULATE_TEXTS.closeLog));
		close.title = this.translate(SIMULATE_TEXTS.closeLog);
		close.append(islandIcon(X));
		close.addEventListener("click", () => {
			this.showLog(false);
			this.canvas.focus();
		});
		head.append(islandIcon(SCROLL_TEXT), title, close);
		this.rows.className = "simulation-log-rows";
		this.rows.setAttribute("role", "log");
		this.log.append(head, this.rows);
	}
	button(className, onClick, icon, label, shortcut) {
		const button = document.createElement("button");
		button.type = "button";
		button.className = `modeler-island-button ${className}`;
		if (icon) button.append(islandIcon(icon));
		if (label) this.name(button, label, shortcut);
		button.addEventListener("click", onClick);
		return button;
	}
	name(button, label, shortcut) {
		const text = this.translate(label);
		button.setAttribute("aria-label", text);
		button.dataset.tooltip = text;
		if (shortcut && this.hasKeys) {
			button.dataset.shortcut = shortcut;
			button.setAttribute("aria-keyshortcuts", shortcut);
		} else {
			delete button.dataset.shortcut;
			button.removeAttribute("aria-keyshortcuts");
		}
	}
	render(state) {
		if (!state.active) this.logOpen = false;
		this.toolbar.hidden = !state.active;
		this.canvas.getContainer().classList.toggle("simulation-paused", state.active && state.paused);
		this.log.hidden = !(state.active && this.logOpen);
		this.renderPlay(state);
		this.reset.disabled = !state.canReset;
		const speed = `${state.speed === .5 ? "½" : state.speed}×`;
		this.speed.textContent = speed;
		this.speed.setAttribute("aria-label", `${this.translate(SIMULATE_TEXTS.speed)} ${speed}`);
		this.logButton.setAttribute("aria-pressed", String(this.logOpen));
		if (!this.log.hidden) this.renderSteps(state.steps);
	}
	renderPlay(state) {
		const playing = state.running && !state.paused;
		this.play.replaceChildren(islandIcon(playing ? PAUSE : PLAY));
		if (!state.running) this.name(this.play, SIMULATE_TEXTS.play);
		else this.name(this.play, state.paused ? SIMULATE_TEXTS.resume : SIMULATE_TEXTS.pause, "Space");
	}
	renderSteps(steps) {
		if (!steps.length) {
			const empty = document.createElement("div");
			empty.className = "simulation-log-empty";
			empty.textContent = this.translate(SIMULATE_TEXTS.emptyLog);
			this.rows.replaceChildren(empty);
			return;
		}
		this.rows.replaceChildren(...steps.map((step, index) => SimulationControls.row(step, index === steps.length - 1)));
		this.rows.scrollTop = this.rows.scrollHeight;
	}
	showLog(open) {
		this.logOpen = open;
		this.render(this.run.state);
	}
	onKey(keyEvent) {
		if (!this.run.state.active) return;
		if (keyEvent.key === "l" || keyEvent.key === "L") {
			if (!keyEvent.metaKey && !keyEvent.ctrlKey && !keyEvent.altKey) this.showLog(!this.logOpen);
			return true;
		}
		if (keyEvent.key === "Escape" && this.logOpen) {
			this.showLog(false);
			return true;
		}
	}
	static row(step, current) {
		const row = document.createElement("div");
		row.className = current ? "simulation-log-row is-current" : "simulation-log-row";
		const number = document.createElement("span");
		number.className = "simulation-log-number";
		number.textContent = String(step.number);
		const name = document.createElement("span");
		name.className = "simulation-log-name";
		name.textContent = step.name;
		row.append(number, SimulationControls.kindIcon(step.kind), name);
		if (step.color) {
			const instance = document.createElement("span");
			instance.className = "simulation-log-instance";
			instance.style.background = step.color;
			row.append(instance);
		}
		return row;
	}
	static kindIcon(kind) {
		const icon = document.createElementNS(SVG, "svg");
		icon.setAttribute("class", "simulation-log-kind");
		icon.setAttribute("viewBox", "0 0 24 24");
		icon.setAttribute("aria-hidden", "true");
		const [tag, attributes] = KIND_SHAPES[kind];
		const shape = document.createElementNS(SVG, tag);
		Object.entries(attributes).forEach(([name, value]) => shape.setAttribute(name, value));
		icon.append(shape);
		return icon;
	}
};
_defineProperty(SimulationControls, "$inject", [
	"simulationRun",
	"canvas",
	"translate",
	"injector"
]);
var SimulationControlsModule = {
	__init__: ["simulationControls"],
	simulationRun: ["type", SimulationRun],
	simulationControls: ["type", SimulationControls]
};
var ScopeTraits = Object.freeze({
	ACTIVATED: 1,
	RUNNING: 2,
	ENDING: 4,
	ENDED: 8,
	DESTROYED: 16,
	FAILED: 32,
	TERMINATED: 64,
	CANCELED: 128,
	COMPLETED: 256,
	COMPENSABLE: 512,
	ACTIVE: 7,
	NOT_DEAD: 9
});
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/ScopeStates.js
var SELF = {};
function illegalTransition(state, target) {
	throw new Error(`illegal transition: ${state.name} -> ${target}`);
}
function orSelf(state, self) {
	if (state === SELF) return self;
	return state;
}
var ScopeState = class {
	constructor(name, traits, transitions = {}) {
		this.name = name;
		this.traits = traits;
		this.setTransitions(transitions);
	}
	setTransitions({ start, cancel, complete, destroy, fail, terminate, compensable }) {
		this._start = orSelf(start, this);
		this._compensable = orSelf(compensable, this);
		this._cancel = orSelf(cancel, this);
		this._complete = orSelf(complete, this);
		this._destroy = orSelf(destroy, this);
		this._fail = orSelf(fail, this);
		this._terminate = orSelf(terminate, this);
	}
	hasTrait(trait) {
		return (this.traits & trait) !== 0;
	}
	complete() {
		return this._complete || illegalTransition(this, "complete");
	}
	destroy() {
		return this._destroy || illegalTransition(this, "destroy");
	}
	cancel() {
		return this._cancel || illegalTransition(this, "cancel");
	}
	fail() {
		return this._fail || illegalTransition(this, "fail");
	}
	terminate() {
		return this._terminate || illegalTransition(this, "terminate");
	}
	compensable() {
		return this._compensable || illegalTransition(this, "compensable");
	}
	start() {
		return this._start || illegalTransition(this, "start");
	}
};
var FAILED = new ScopeState("failed", ScopeTraits.DESTROYED | ScopeTraits.FAILED);
var TERMINATED = new ScopeState("terminated", ScopeTraits.DESTROYED | ScopeTraits.TERMINATED | ScopeTraits.COMPLETED);
var COMPLETED = new ScopeState("completed", ScopeTraits.DESTROYED | ScopeTraits.COMPLETED);
var TERMINATING = new ScopeState("terminating", ScopeTraits.ENDING | ScopeTraits.TERMINATED | ScopeTraits.COMPLETED, { destroy: TERMINATED });
var CANCELING = new ScopeState("canceling", ScopeTraits.ENDING | ScopeTraits.FAILED | ScopeTraits.CANCELED, {
	destroy: FAILED,
	complete: SELF,
	terminate: TERMINATING
});
var COMPLETING = new ScopeState("completing", ScopeTraits.ENDING | ScopeTraits.COMPLETED, {
	destroy: COMPLETED,
	cancel: CANCELING,
	terminate: TERMINATING
});
var FAILING = new ScopeState("failing", ScopeTraits.ENDING | ScopeTraits.FAILED, {
	cancel: CANCELING,
	complete: COMPLETING,
	destroy: FAILED,
	terminate: TERMINATING
});
var COMPENSABLE_COMPLETED = new ScopeState("compensable:completed", ScopeTraits.ENDED | ScopeTraits.COMPLETED);
var COMPENSABLE_COMPLETING = new ScopeState("compensable:completing", ScopeTraits.ENDING | ScopeTraits.COMPLETED, {
	destroy: COMPENSABLE_COMPLETED,
	terminate: TERMINATING,
	compensable: SELF
});
var COMPENSABLE_FAILING = new ScopeState("compensable:failing", ScopeTraits.ENDING | ScopeTraits.FAILED, {
	complete: COMPENSABLE_COMPLETING,
	terminate: TERMINATING,
	destroy: FAILED
});
COMPENSABLE_COMPLETED.setTransitions({
	cancel: CANCELING,
	fail: COMPENSABLE_FAILING,
	destroy: COMPLETED,
	compensable: SELF
});
var COMPENSABLE_RUNNING = new ScopeState("compensable:running", ScopeTraits.RUNNING | ScopeTraits.COMPENSABLE, {
	cancel: CANCELING,
	complete: COMPENSABLE_COMPLETING,
	compensable: SELF,
	destroy: COMPENSABLE_COMPLETED,
	fail: COMPENSABLE_FAILING,
	terminate: TERMINATING
});
var RUNNING = new ScopeState("running", ScopeTraits.RUNNING, {
	cancel: CANCELING,
	complete: COMPLETING,
	compensable: COMPENSABLE_RUNNING,
	destroy: TERMINATED,
	fail: FAILING,
	terminate: TERMINATING
});
var ACTIVATED = new ScopeState("activated", ScopeTraits.ACTIVATED, {
	start: RUNNING,
	destroy: TERMINATED
});
var ScopeStates = Object.freeze({
	ACTIVATED,
	RUNNING,
	CANCELING,
	COMPLETING,
	COMPLETED,
	FAILING,
	FAILED,
	TERMINATING,
	TERMINATED
});
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/Scope.js
var Scope = class {
	constructor(id, element, parent = null, initiator = null) {
		this.id = id;
		this.element = element;
		this.parent = parent;
		this.initiator = initiator;
		this.subscriptions = new Set();
		this.children = [];
		this.state = ScopeStates.ACTIVATED;
	}
	get running() {
		return this.hasTrait(ScopeTraits.RUNNING);
	}
	get destroyed() {
		return this.hasTrait(ScopeTraits.DESTROYED);
	}
	get completed() {
		return this.hasTrait(ScopeTraits.COMPLETED);
	}
	get canceled() {
		return this.hasTrait(ScopeTraits.CANCELED);
	}
	get failed() {
		return this.hasTrait(ScopeTraits.FAILED);
	}
	get active() {
		return this.hasTrait(ScopeTraits.ACTIVE);
	}
	hasTrait(trait) {
		return this.state.hasTrait(trait);
	}
	start() {
		this.state = this.state.start();
		return this;
	}
	compensable() {
		this.state = this.state.compensable();
		return this;
	}
	fail(initiator) {
		if (!this.failed) {
			this.state = this.state.fail();
			this.failInitiator = initiator;
		}
		return this;
	}
	cancel(initiator) {
		if (!this.canceled) {
			this.state = this.state.cancel();
			this.cancelInitiator = initiator;
		}
		return this;
	}
	terminate(initiator) {
		this.state = this.state.terminate();
		this.terminateInitiator = initiator;
		return this;
	}
	complete() {
		this.state = this.state.complete();
		return this;
	}
	destroy(initiator) {
		this.state = this.state.destroy();
		this.destroyInitiator = initiator;
		return this;
	}
	getTokens() {
		return this.children.filter((c) => !c.destroyed).length;
	}
	getTokensByElement(element) {
		return this.children.filter((c) => !c.destroyed && c.element === element).length;
	}
};
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/util/SetUtil.js
function filterSet(set, matchFn) {
	const matched = [];
	for (const el of set) if (matchFn(el)) matched.push(el);
	return matched;
}
function findSet(set, matchFn) {
	for (const el of set) if (matchFn(el)) return el;
	return null;
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/util/EventsUtil.js
function eventsMatch(a, b) {
	const attrMatch = [
		"type",
		"name",
		"iref"
	].every((attr) => !(attr in a) || a[attr] === b[attr]);
	const catchAllMatch = !b.ref && (b.type === "error" || b.type === "escalation");
	return attrMatch && (catchAllMatch || refsMatch(a, b));
}
function refsMatch(a, b) {
	const attr = "ref";
	return !(attr in a) || a[attr] === b[attr];
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/util/ModelUtil.js
init_dist();
function filterSequenceFlows(flows) {
	return flows.filter((f) => is$1(f, "bpmn:SequenceFlow"));
}
function isMessageFlow(element) {
	return is$1(element, "bpmn:MessageFlow");
}
function isSequenceFlow$1(element) {
	return is$1(element, "bpmn:SequenceFlow");
}
function isLinkCatch(element) {
	return isCatchEvent(element) && isTypedEvent$1(element, "bpmn:LinkEventDefinition");
}
function isLinkThrow(element) {
	return is$1(element, "bpmn:IntermediateThrowEvent") && isTypedEvent$1(element, "bpmn:LinkEventDefinition");
}
function isCompensationEvent(element) {
	return isCatchEvent(element) && isTypedEvent$1(element, "bpmn:CompensateEventDefinition");
}
function isCompensationActivity(element) {
	return is$1(element, "bpmn:Activity") && element.businessObject.isForCompensation;
}
function isCatchEvent(element) {
	return (is$1(element, "bpmn:CatchEvent") || is$1(element, "bpmn:ReceiveTask")) && !isLabel$2(element);
}
function isBoundaryEvent(element) {
	return is$1(element, "bpmn:BoundaryEvent") && !isLabel$2(element);
}
function isNoneStartEvent(element) {
	return isStartEvent(element) && !isTypedEvent$1(element);
}
function isImplicitStartEvent(element) {
	if (isLabel$2(element)) return false;
	if (!isAny(element, [
		"bpmn:Activity",
		"bpmn:IntermediateCatchEvent",
		"bpmn:IntermediateThrowEvent",
		"bpmn:Gateway",
		"bpmn:EndEvent"
	])) return false;
	if (isLinkCatch(element)) return false;
	if (element.incoming.find(isSequenceFlow$1)) return false;
	if (isCompensationActivity(element)) return false;
	if (isEventSubProcess(element)) return false;
	return true;
}
function isStartEvent(element) {
	return is$1(element, "bpmn:StartEvent") && !isLabel$2(element);
}
function isLabel$2(element) {
	return !!element.labelTarget;
}
function isEventSubProcess(element) {
	return getBusinessObject(element).triggeredByEvent;
}
function isInterrupting(element) {
	return is$1(element, "bpmn:StartEvent") && getBusinessObject(element).isInterrupting || is$1(element, "bpmn:BoundaryEvent") && getBusinessObject(element).cancelActivity;
}
function isAny(element, types) {
	return types.some((type) => is$1(element, type));
}
function isTypedEvent$1(event, eventDefinitionType) {
	return some(getBusinessObject(event).eventDefinitions, (definition) => {
		return eventDefinitionType ? is$1(definition, eventDefinitionType) : true;
	});
}
function getChildren(element, elementRegistry) {
	if (element.children && element.children.length !== 0) return element.children;
	if (is$1(element, "bpmn:SubProcess") && !element.di.isExpanded) return elementRegistry.get(getPlaneIdFromShape(element)).children;
	return [];
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/Simulator.js
function Simulator(injector, eventBus, elementRegistry) {
	const ids = injector.get("scopeIds", false) || new Ids([32, 36]);
	const configuration = {};
	const behaviors = {};
	const noopBehavior = new NoopBehavior();
	const changedElements = new Set();
	const jobs = [];
	const scopes = new Set();
	const subscriptions = new Set();
	on("tick", function() {
		for (const element of changedElements) emit("elementChanged", { element });
		changedElements.clear();
	});
	function queue(scope, task) {
		jobs.push([task, scope]);
		if (jobs.length !== 1) return;
		let next;
		while (next = jobs[0]) {
			const [task, scope] = next;
			if (!scope.destroyed) task();
			jobs.shift();
		}
		emit("tick");
	}
	function getBehavior(element) {
		return behaviors[element.type] || noopBehavior;
	}
	function signal(context) {
		const { element, parentScope, initiator = null, scope = initializeScope({
			element,
			parent: parentScope,
			initiator
		}) } = context;
		queue(scope, function() {
			if (!scope.running) scope.start();
			trace("signal", {
				...context,
				scope
			});
			getBehavior(element).signal({
				...context,
				scope
			});
			if (scope.parent) scopeChanged(scope.parent);
		});
		return scope;
	}
	function enter(context) {
		const { element, scope: parentScope, initiator = parentScope } = context;
		const scope = initializeScope({
			element,
			parent: parentScope,
			initiator
		});
		queue(scope, function() {
			if (!scope.running) scope.start();
			trace("enter", context);
			getBehavior(element).enter({
				...context,
				initiator,
				scope
			});
			if (scope.parent) scopeChanged(scope.parent);
		});
		return scope;
	}
	function exit(context) {
		const { element, scope, initiator = scope } = context;
		queue(scope, function() {
			trace("exit", context);
			getBehavior(element).exit({
				...context,
				initiator
			});
			if (scope.running) scope.complete();
			destroyScope(scope, initiator);
			scope.parent && scopeChanged(scope.parent);
		});
	}
	function trigger(context) {
		const { event: _event, initiator, scope } = context;
		const event = getEvent(_event);
		const subscriptions = scope.subscriptions;
		let matchingSubscriptions = filterSet(subscriptions, (subscription) => eventsMatch(event, subscription.event));
		if (event.type === "error" || event.type === "escalation") {
			const referenceSubscriptions = filterSet(matchingSubscriptions, (subscription) => refsMatch(event, subscription.event));
			if (matchingSubscriptions.every((subscription) => subscription.event.boundary) && referenceSubscriptions.some((subscription) => subscription.event.boundary) || referenceSubscriptions.some((subscription) => !subscription.event.boundary)) matchingSubscriptions = referenceSubscriptions;
		}
		const nonInterrupting = matchingSubscriptions.filter((subscription) => !subscription.event.interrupting);
		const interrupting = matchingSubscriptions.filter((subscription) => subscription.event.interrupting);
		if (!interrupting.length) return nonInterrupting.map((subscription) => subscription.triggerFn(initiator)).flat();
		const interrupt = interrupting.find((subscription) => !subscription.event.boundary) || interrupting[0];
		const remainingSubscriptions = filterSet(subscriptions, (subscription) => subscription.event.persistent || isRethrow(subscription.event, interrupt.event));
		subscriptions.forEach((subscription) => {
			if (!remainingSubscriptions.includes(subscription)) subscription.remove();
		});
		return [interrupt.triggerFn(initiator)].flat().filter((s) => s);
	}
	function subscribe(scope, event, triggerFn) {
		event = getEvent(event);
		const element = event.element;
		const subscription = {
			scope,
			event,
			element,
			triggerFn,
			remove() {
				unsubscribe(subscription);
			}
		};
		subscriptions.add(subscription);
		scope.subscriptions.add(subscription);
		if (element) elementChanged(element);
		return subscription;
	}
	function unsubscribe(subscription) {
		const { scope, event } = subscription;
		subscriptions.delete(subscription);
		scope.subscriptions.delete(subscription);
		if (event.element) elementChanged(event.element);
	}
	function createInternalRef(element) {
		if (is$1(element, "bpmn:StartEvent") || is$1(element, "bpmn:IntermediateCatchEvent") || is$1(element, "bpmn:ReceiveTask") || isSpecialBoundaryEvent(element)) return getBusinessObject(element).name || element.id;
		return null;
	}
	function getNoneEvent(element) {
		return {
			element,
			interrupting: false,
			boundary: false,
			iref: element.id,
			type: "none"
		};
	}
	function getEvent(element) {
		if (!element.businessObject) return element;
		const interrupting = isInterrupting(element);
		const boundary = isBoundaryEvent(element);
		const iref = createInternalRef(element);
		const baseEvent = {
			element,
			interrupting,
			boundary,
			...iref ? { iref } : {}
		};
		const eventDefinition = getEventDefinitions(element)[0];
		if (!eventDefinition) return {
			...baseEvent,
			type: isImplicitMessageCatch(element) ? "message" : "none"
		};
		if (is$1(eventDefinition, "bpmn:LinkEventDefinition")) return {
			...baseEvent,
			type: "link",
			name: eventDefinition.name
		};
		if (is$1(eventDefinition, "bpmn:SignalEventDefinition")) return {
			...baseEvent,
			type: "signal",
			ref: eventDefinition.signalRef
		};
		if (is$1(eventDefinition, "bpmn:TimerEventDefinition")) return {
			...baseEvent,
			type: "timer"
		};
		if (is$1(eventDefinition, "bpmn:ConditionalEventDefinition")) return {
			...baseEvent,
			type: "condition"
		};
		if (is$1(eventDefinition, "bpmn:EscalationEventDefinition")) return {
			...baseEvent,
			type: "escalation",
			ref: eventDefinition.escalationRef
		};
		if (is$1(eventDefinition, "bpmn:CancelEventDefinition")) return {
			...baseEvent,
			type: "cancel"
		};
		if (is$1(eventDefinition, "bpmn:ErrorEventDefinition")) return {
			...baseEvent,
			type: "error",
			ref: eventDefinition.errorRef
		};
		if (is$1(eventDefinition, "bpmn:MessageEventDefinition")) return {
			...baseEvent,
			type: "message",
			ref: eventDefinition.messageRef
		};
		if (is$1(eventDefinition, "bpmn:CompensateEventDefinition")) {
			let ref = eventDefinition.activityRef && elementRegistry.get(eventDefinition.activityRef.id);
			if (!ref) {
				if (isStartEvent(element) && isEventSubProcess(element.parent)) ref = element.parent.parent;
				else if (isBoundaryEvent(element)) ref = element.host;
				else ref = element.parent;
			}
			return {
				...baseEvent,
				type: "compensate",
				ref,
				persistent: true
			};
		}
		throw new Error("unknown event definition", eventDefinition);
	}
	function createScope(context, emitEvent = true) {
		const { element, parent: parentScope, initiator } = context;
		emitEvent && trace("createScope", {
			element,
			scope: parentScope
		});
		const scope = new Scope(ids.next(), element, parentScope, initiator);
		if (parentScope) parentScope.children.push(scope);
		scopes.add(scope);
		emitEvent && emit("createScope", { scope });
		elementChanged(element);
		if (parentScope) elementChanged(parentScope.element);
		return scope;
	}
	function subscriptionFilter(filter) {
		if (typeof filter === "function") return filter;
		const { event: _event, element, scope } = filter;
		const elements = filter.elements || element && [element];
		const event = _event && getEvent(_event);
		return ((subscription) => (!event || eventsMatch(event, subscription.event)) && (!elements || elements.includes(subscription.element)) && (!scope || scope === subscription.scope));
	}
	function scopeSubscriptionFilter(event) {
		const matchesSubscription = event === "function" ? event : subscriptionFilter(event);
		return ((scope) => Array.from(scope.subscriptions).some(matchesSubscription));
	}
	function scopeFilter(filter) {
		if (typeof filter === "function") return filter;
		const { element, waitsOnElement, parent, trait = ScopeTraits.RUNNING, subscribedTo } = filter;
		const isSubscribed = subscribedTo ? scopeSubscriptionFilter(subscribedTo) : () => true;
		return ((scope) => (!element || scope.element === element) && (!parent || scope.parent === parent) && (!waitsOnElement || scope.getTokensByElement(waitsOnElement) > 0) && scope.hasTrait(trait) && isSubscribed(scope));
	}
	function findSubscriptions(filter) {
		return filterSet(subscriptions, subscriptionFilter(filter));
	}
	function findSubscription(filter) {
		return findSet(subscriptions, subscriptionFilter(filter));
	}
	function findScopes(filter) {
		return filterSet(scopes, scopeFilter(filter));
	}
	function findScope(filter) {
		return findSet(scopes, scopeFilter(filter));
	}
	function destroyScope(scope, initiator = null) {
		if (scope.destroyed) return;
		scope.destroy(initiator);
		for (const subscription of scope.subscriptions) {
			const trait = subscription.event.traits || ScopeTraits.ACTIVE;
			if (!scope.hasTrait(trait)) unsubscribe(subscription);
		}
		if (scope.destroyed) {
			for (const childScope of scope.children) if (!childScope.destroyed) destroyScope(childScope, initiator);
			trace("destroyScope", {
				element: scope.element,
				scope
			});
			scopes.delete(scope);
			emit("destroyScope", { scope });
		}
		elementChanged(scope.element);
		if (scope.parent) elementChanged(scope.parent.element);
	}
	function trace(action, context) {
		emit("trace", {
			...context,
			action
		});
	}
	function elementChanged(element) {
		changedElements.add(element);
		if (!jobs.length) emit("tick");
	}
	function scopeChanged(scope) {
		emit("scopeChanged", { scope });
	}
	function emit(event, payload = {}) {
		return eventBus.fire(`tokenSimulation.simulator.${event}`, payload);
	}
	function on(event, callback) {
		eventBus.on("tokenSimulation.simulator." + event, callback);
	}
	function off(event, callback) {
		eventBus.off("tokenSimulation.simulator." + event, callback);
	}
	function setConfig(element, updatedConfig) {
		const existingConfig = getConfig(element);
		configuration[element.id || element] = {
			...existingConfig,
			...updatedConfig
		};
		elementChanged(element);
	}
	function initializeRootScopes() {
		const rootScopes = [];
		elementRegistry.forEach((element) => {
			if (!isAny(element, ["bpmn:Process", "bpmn:Participant"])) return;
			const scope = createScope({ element }, false);
			rootScopes.push(scope);
			const startEvents = element.children.filter(isStartEvent);
			const implicitStartEvents = element.children.filter(isImplicitStartEvent);
			for (const startEvent of startEvents) subscribe(scope, {
				...getEvent(startEvent),
				interrupting: false
			}, (initiator) => signal({
				element,
				startEvent,
				initiator
			}));
			if (!startEvents.length) for (const implicitStartEvent of implicitStartEvents) subscribe(scope, getNoneEvent(implicitStartEvent), (initiator) => signal({
				element,
				initiator
			}));
		});
		return rootScopes;
	}
	function initializeScope(context) {
		const { element } = context;
		const scope = createScope(context);
		const { attachers = [] } = element;
		const children = getChildren(element, elementRegistry);
		for (const childElement of children) if (isEventSubProcess(childElement)) {
			const startEvents = getChildren(childElement, elementRegistry).filter((element) => isStartEvent(element) && !isCompensationEvent(element));
			for (const startEvent of startEvents) subscribe(scope, startEvent, (initiator) => {
				return signal({
					element: childElement,
					parentScope: scope,
					startEvent,
					initiator
				});
			});
		}
		for (const attacher of attachers) if (isBoundaryEvent(attacher) && !isCompensationEvent(attacher)) subscribe(scope, attacher, (initiator) => {
			return signal({
				element: attacher,
				parentScope: scope.parent,
				hostScope: scope,
				initiator
			});
		});
		return scope;
	}
	function getConfig(element) {
		return configuration[element.id || element] || {};
	}
	function waitForScopes(scope, scopes) {
		if (!scopes.length) return;
		const event = {
			type: "all-completed",
			persistent: false
		};
		const remainingScopes = new Set(scopes);
		const destroyListener = (destroyEvent) => {
			remainingScopes.delete(destroyEvent.scope);
			if (remainingScopes.size === 0) {
				off("destroyScope", destroyListener);
				trigger({
					scope,
					event
				});
			}
		};
		on("destroyScope", destroyListener);
		return event;
	}
	function waitAtElement(element, wait = true) {
		setConfig(element, { wait });
	}
	function reset() {
		for (const scope of scopes) destroyScope(scope);
		for (const rootScope of initializeRootScopes()) scopes.add(rootScope);
		emit("tick");
		emit("reset");
	}
	this.createScope = createScope;
	this.destroyScope = destroyScope;
	this.findScope = findScope;
	this.findScopes = findScopes;
	this.findSubscription = findSubscription;
	this.findSubscriptions = findSubscriptions;
	this.waitAtElement = waitAtElement;
	this.waitForScopes = waitForScopes;
	this.setConfig = setConfig;
	this.getConfig = getConfig;
	this.signal = signal;
	this.enter = enter;
	this.exit = exit;
	this.subscribe = subscribe;
	this.trigger = trigger;
	this.reset = reset;
	this.on = on;
	this.off = off;
	this.registerBehavior = function(element, behavior) {
		behaviors[element] = behavior;
	};
}
Simulator.$inject = [
	"injector",
	"eventBus",
	"elementRegistry"
];
function NoopBehavior() {
	this.signal = function(context) {
		console.log("ignored #exit", context.element);
	};
	this.exit = function(context) {
		console.log("ignored #exit", context.element);
	};
	this.enter = function(context) {
		console.log("ignored #enter", context.element);
	};
}
function isRethrow(event, interrupt) {
	return event.boundary && !interrupt.boundary;
}
function isImplicitMessageCatch(element) {
	return is$1(element, "bpmn:ReceiveTask") || element.incoming.some((element) => is$1(element, "bpmn:MessageFlow"));
}
function isSpecialBoundaryEvent(element) {
	if (!isBoundaryEvent(element)) return false;
	const eventDefinitions = getEventDefinitions(element);
	return !eventDefinitions[0] || isAny(eventDefinitions[0], ["bpmn:ConditionalEventDefinition", "bpmn:TimerEventDefinition"]);
}
function getEventDefinitions(element) {
	return element.businessObject.get("eventDefinitions") || [];
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/StartEventBehavior.js
function StartEventBehavior(simulator, activityBehavior) {
	this._simulator = simulator;
	this._activityBehavior = activityBehavior;
	simulator.registerBehavior("bpmn:StartEvent", this);
}
StartEventBehavior.prototype.signal = function(context) {
	this._simulator.exit(context);
};
StartEventBehavior.prototype.exit = function(context) {
	this._activityBehavior.exit(context);
};
StartEventBehavior.$inject = ["simulator", "activityBehavior"];
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/EndEventBehavior.js
function EndEventBehavior(simulator, scopeBehavior, intermediateThrowEventBehavior) {
	this._intermediateThrowEventBehavior = intermediateThrowEventBehavior;
	this._scopeBehavior = scopeBehavior;
	simulator.registerBehavior("bpmn:EndEvent", this);
}
EndEventBehavior.$inject = [
	"simulator",
	"scopeBehavior",
	"intermediateThrowEventBehavior"
];
EndEventBehavior.prototype.enter = function(context) {
	this._intermediateThrowEventBehavior.enter(context);
};
EndEventBehavior.prototype.signal = function(context) {
	this._intermediateThrowEventBehavior.signal(context);
};
EndEventBehavior.prototype.exit = function(context) {
	const { scope } = context;
	this._scopeBehavior.tryExit(scope.parent, scope);
};
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/BoundaryEventBehavior.js
function BoundaryEventBehavior(simulator, activityBehavior, scopeBehavior) {
	this._simulator = simulator;
	this._activityBehavior = activityBehavior;
	this._scopeBehavior = scopeBehavior;
	simulator.registerBehavior("bpmn:BoundaryEvent", this);
}
BoundaryEventBehavior.prototype.signal = function(context) {
	const { element, scope, hostScope = this._simulator.findScope({
		parent: scope.parent,
		element: element.host
	}) } = context;
	if (!hostScope) throw new Error("host scope not found");
	if (getBusinessObject(element).cancelActivity) {
		this._scopeBehavior.interrupt(hostScope, scope);
		const event = this._scopeBehavior.tryExit(hostScope, scope);
		if (event) {
			const subscription = this._simulator.subscribe(hostScope, event, (initiator) => {
				subscription.remove();
				return this._simulator.exit(context);
			});
			return;
		}
	}
	this._simulator.exit(context);
};
BoundaryEventBehavior.prototype.exit = function(context) {
	this._activityBehavior.exit(context);
};
BoundaryEventBehavior.$inject = [
	"simulator",
	"activityBehavior",
	"scopeBehavior"
];
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/IntermediateCatchEventBehavior.js
function IntermediateCatchEventBehavior(simulator, activityBehavior) {
	this._activityBehavior = activityBehavior;
	this._simulator = simulator;
	simulator.registerBehavior("bpmn:IntermediateCatchEvent", this);
	simulator.registerBehavior("bpmn:ReceiveTask", this);
}
IntermediateCatchEventBehavior.$inject = ["simulator", "activityBehavior"];
IntermediateCatchEventBehavior.prototype.signal = function(context) {
	return this._simulator.exit(context);
};
IntermediateCatchEventBehavior.prototype.enter = function(context) {
	const { element } = context;
	return this._activityBehavior.signalOnEvent(context, element);
};
IntermediateCatchEventBehavior.prototype.exit = function(context) {
	this._activityBehavior.exit(context);
};
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/IntermediateThrowEventBehavior.js
function IntermediateThrowEventBehavior(simulator, activityBehavior, eventBehaviors) {
	this._simulator = simulator;
	this._activityBehavior = activityBehavior;
	this._eventBehaviors = eventBehaviors;
	simulator.registerBehavior("bpmn:IntermediateThrowEvent", this);
	simulator.registerBehavior("bpmn:SendTask", this);
}
IntermediateThrowEventBehavior.prototype.enter = function(context) {
	const { element } = context;
	const eventBehavior = this._eventBehaviors.get(element);
	if (eventBehavior) {
		const event = eventBehavior(context);
		if (event) return this._activityBehavior.signalOnEvent(context, event);
	}
	this._activityBehavior.enter(context);
};
IntermediateThrowEventBehavior.prototype.signal = function(context) {
	this._activityBehavior.signal(context);
};
IntermediateThrowEventBehavior.prototype.exit = function(context) {
	this._activityBehavior.exit(context);
};
IntermediateThrowEventBehavior.$inject = [
	"simulator",
	"activityBehavior",
	"eventBehaviors"
];
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/ExclusiveGatewayBehavior.js
function ExclusiveGatewayBehavior(simulator, scopeBehavior) {
	this._scopeBehavior = scopeBehavior;
	this._simulator = simulator;
	simulator.registerBehavior("bpmn:ExclusiveGateway", this);
}
ExclusiveGatewayBehavior.prototype.enter = function(context) {
	this._simulator.exit(context);
};
ExclusiveGatewayBehavior.prototype.exit = function(context) {
	const { element, scope } = context;
	const outgoings = filterSequenceFlows(element.outgoing);
	if (outgoings.length === 1) return this._simulator.enter({
		element: outgoings[0],
		scope: scope.parent
	});
	const { activeOutgoing } = this._simulator.getConfig(element);
	const outgoing = outgoings.find((o) => o === activeOutgoing);
	if (!outgoing) return this._scopeBehavior.tryExit(scope.parent, scope);
	return this._simulator.enter({
		element: outgoing,
		scope: scope.parent
	});
};
ExclusiveGatewayBehavior.$inject = ["simulator", "scopeBehavior"];
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/ParallelGatewayBehavior.js
function ParallelGatewayBehavior(simulator, activityBehavior) {
	this._simulator = simulator;
	this._activityBehavior = activityBehavior;
	simulator.registerBehavior("bpmn:ParallelGateway", this);
}
ParallelGatewayBehavior.prototype.enter = function(context) {
	const { scope } = context;
	const joiningScopes = this._findJoiningScopes(context);
	if (joiningScopes.length) {
		for (const childScope of joiningScopes) if (childScope !== scope) this._simulator.destroyScope(childScope.complete(), scope);
		this._simulator.exit(context);
	}
};
ParallelGatewayBehavior.prototype._findJoiningScopes = function(enterContext) {
	const { scope, element } = enterContext;
	const sequenceFlows = filterSequenceFlows(element.incoming);
	const { parent: parentScope } = scope;
	const elementScopes = this._simulator.findScopes({
		parent: parentScope,
		element
	});
	const matchingScopes = sequenceFlows.map((flow) => elementScopes.find((scope) => scope.initiator.element === flow)).filter((scope) => scope);
	if (matchingScopes.length === sequenceFlows.length) return matchingScopes;
	else return [];
};
ParallelGatewayBehavior.prototype.exit = function(context) {
	this._activityBehavior.exit(context);
};
ParallelGatewayBehavior.$inject = ["simulator", "activityBehavior"];
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/EventBasedGatewayBehavior.js
function EventBasedGatewayBehavior(simulator) {
	this._simulator = simulator;
	simulator.registerBehavior("bpmn:EventBasedGateway", this);
}
EventBasedGatewayBehavior.$inject = ["simulator"];
EventBasedGatewayBehavior.prototype.enter = function(context) {
	const { element, scope } = context;
	const parentScope = scope.parent;
	const subscriptions = getTriggers(element).map((triggerElement) => this._simulator.subscribe(parentScope, triggerElement, (initiator) => {
		subscriptions.forEach((subscription) => subscription.remove());
		this._simulator.destroyScope(scope, initiator);
		return this._simulator.signal({
			element: triggerElement,
			parentScope,
			initiator
		});
	}));
};
function getTriggers(element) {
	return element.outgoing.map((outgoing) => outgoing.target).filter((activity) => isAny(activity, ["bpmn:IntermediateCatchEvent", "bpmn:ReceiveTask"]));
}
// ../../node_modules/bpmn-js-token-simulation/lib/util/ElementHelper.js
init_dist();
function getEventDefinition(event, eventDefinitionType) {
	return find(getBusinessObject(event).eventDefinitions, (definition) => {
		return is$1(definition, eventDefinitionType);
	});
}
function isTypedEvent(event, eventDefinitionType) {
	return some(getBusinessObject(event).eventDefinitions, (definition) => {
		return is$1(definition, eventDefinitionType);
	});
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/InclusiveGatewayBehavior.js
function InclusiveGatewayBehavior(simulator, activityBehavior) {
	this._simulator = simulator;
	this._activityBehavior = activityBehavior;
	simulator.registerBehavior("bpmn:InclusiveGateway", this);
}
InclusiveGatewayBehavior.prototype.enter = function(context) {
	this._tryJoin(context);
};
InclusiveGatewayBehavior.prototype.exit = function(context) {
	const { element, scope } = context;
	if (filterSequenceFlows(element.outgoing).length > 1) {
		const { activeOutgoing = [] } = this._simulator.getConfig(element);
		if (!activeOutgoing.length) throw new Error("no outgoing configured");
		for (const outgoing of activeOutgoing) this._simulator.enter({
			element: outgoing,
			scope: scope.parent
		});
	} else this._activityBehavior.exit(context);
};
InclusiveGatewayBehavior.prototype._tryJoin = function(context) {
	var exclude = context.exclude || [];
	const { scope, element } = context;
	const { parent: parentScope } = scope;
	const incomingSequenceFlows = filterSequenceFlows(element.incoming);
	const gatewayScopes = this._simulator.findScopes({
		parent: parentScope,
		element
	}).filter((s) => !exclude.includes(s));
	const incomingFlowsWithoutToken = incomingSequenceFlows.filter((flow) => !gatewayScopes.find((s) => s.initiator.element === flow));
	const incomingFlowsWithToken = incomingSequenceFlows.filter((flow) => gatewayScopes.find((s) => s.initiator.element === flow));
	const requiredScopes = this._getRemainingScopes(context).filter((scope) => incomingFlowsWithoutToken.some((flow) => this._canReachElement(context, scope.element, flow))).filter((scope) => !incomingFlowsWithToken.some((flow) => this._canReachElement(context, scope.element, flow)));
	if (!requiredScopes.length) this._join(context, incomingFlowsWithToken, gatewayScopes, exclude);
	if (this._simulator.findScopes({
		parent: parentScope,
		element
	}).filter((s) => !exclude.includes(s))[0] !== scope) return;
	const event = this._simulator.waitForScopes(scope, requiredScopes);
	const subscription = this._simulator.subscribe(scope, event, () => {
		subscription.remove();
		this._tryJoin(context);
	});
};
InclusiveGatewayBehavior.prototype._getRemainingScopes = function(context) {
	const { scope, element } = context;
	const { parent: parentScope } = scope;
	return this._simulator.findScopes((scope) => scope.parent === parentScope && scope.element !== element);
};
InclusiveGatewayBehavior.prototype._join = function(context, incomingFlowsWithToken, gatewayScopes, exclude) {
	const { scope } = context;
	const consumeScopes = incomingFlowsWithToken.map((flow) => gatewayScopes.find((s) => s.initiator.element === flow));
	for (const childScope of consumeScopes) if (childScope !== scope) this._simulator.destroyScope(childScope.complete(), scope);
	this._simulator.exit(context);
	exclude.push(scope);
	const stayingScopes = gatewayScopes.filter((s) => !consumeScopes.includes(s));
	if (stayingScopes.length) this._tryJoin({
		initiator: stayingScopes[0].initiator,
		element: stayingScopes[0].element,
		scope: stayingScopes[0],
		exclude
	});
};
InclusiveGatewayBehavior.prototype._canReachElement = function(context, targetElement, currentElement, traversed = new Set()) {
	if (context.element === currentElement) return false;
	if (traversed.has(currentElement)) return false;
	traversed.add(currentElement);
	if (targetElement === currentElement) return true;
	if (isSequenceFlow$1(currentElement)) return this._canReachElement(context, targetElement, currentElement.source, traversed);
	if (isLinkCatch(currentElement)) return filterLinkThrowEvents(currentElement.parent.children, getLinkName(currentElement)).some((linkThrowEvent) => this._canReachElement(context, targetElement, linkThrowEvent, traversed));
	return filterSequenceFlows(currentElement.incoming).some((flow) => this._canReachElement(context, targetElement, flow, traversed));
};
function getLinkName(element) {
	return getEventDefinition(element, "bpmn:LinkEventDefinition").name;
}
function filterLinkThrowEvents(elements, linkName) {
	return elements.filter((e) => isLinkThrow(e) && getLinkName(e) === linkName);
}
InclusiveGatewayBehavior.$inject = ["simulator", "activityBehavior"];
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/ActivityBehavior.js
function ActivityBehavior(simulator, scopeBehavior, transactionBehavior) {
	this._simulator = simulator;
	this._scopeBehavior = scopeBehavior;
	this._transactionBehavior = transactionBehavior;
	for (const element of [
		"bpmn:BusinessRuleTask",
		"bpmn:CallActivity",
		"bpmn:ManualTask",
		"bpmn:ScriptTask",
		"bpmn:ServiceTask",
		"bpmn:Task",
		"bpmn:UserTask"
	]) simulator.registerBehavior(element, this);
}
ActivityBehavior.$inject = [
	"simulator",
	"scopeBehavior",
	"transactionBehavior"
];
ActivityBehavior.prototype.signal = function(context) {
	const event = this._triggerMessages(context);
	if (event) return this.signalOnEvent(context, event);
	this._simulator.exit(context);
};
ActivityBehavior.prototype.enter = function(context) {
	const { element } = context;
	const continueEvent = this.waitAtElement(element);
	if (continueEvent) return this.signalOnEvent(context, continueEvent);
	const event = this._triggerMessages(context);
	if (event) return this.signalOnEvent(context, event);
	this._simulator.exit(context);
};
ActivityBehavior.prototype.exit = function(context) {
	const { element, scope } = context;
	const parentScope = scope.parent;
	const completing = scope.active && !scope.failed;
	if (completing && !isEventSubProcess(element)) this._transactionBehavior.registerCompensation(scope);
	const activatedFlows = completing ? element.outgoing.filter(isSequenceFlow$1) : [];
	activatedFlows.forEach((element) => this._simulator.enter({
		element,
		scope: parentScope
	}));
	if (activatedFlows.length === 0) this._scopeBehavior.tryExit(parentScope, scope);
};
ActivityBehavior.prototype.signalOnEvent = function(context, event) {
	const { scope, element } = context;
	const subscription = this._simulator.subscribe(scope, event, (initiator) => {
		subscription.remove();
		return this._simulator.signal({
			scope,
			element,
			initiator
		});
	});
};
ActivityBehavior.prototype.waitAtElement = function(element) {
	return this._simulator.getConfig(element).wait && {
		element,
		type: "continue",
		interrupting: false,
		boundary: false
	};
};
ActivityBehavior.prototype._getMessageContexts = function(element, after = null) {
	const filterAfter = after ? (ctx) => ctx.referencePoint.x > after.x : () => true;
	const sortByReference = (a, b) => a.referencePoint.x - b.referencePoint.x;
	return [...element.incoming.filter(isMessageFlow).map((flow) => ({
		incoming: flow,
		referencePoint: last(flow.waypoints)
	})), ...element.outgoing.filter(isMessageFlow).map((flow) => ({
		outgoing: flow,
		referencePoint: first(flow.waypoints)
	}))].sort(sortByReference).filter(filterAfter);
};
ActivityBehavior.prototype._triggerMessages = function(context) {
	const { element, initiator, scope } = context;
	let messageContexts = scope.messageContexts;
	if (!messageContexts) messageContexts = scope.messageContexts = this._getMessageContexts(element);
	const initiatingFlow = initiator && initiator.element;
	if (isMessageFlow(initiatingFlow)) {
		if (scope.expectedIncoming !== initiatingFlow) {
			console.debug("Simulator :: ActivityBehavior :: ignoring out-of-bounds message");
			return;
		}
	}
	while (messageContexts.length) {
		const { incoming, outgoing } = messageContexts.shift();
		if (incoming) {
			if (!initiator) continue;
			scope.expectedIncoming = incoming;
			return {
				element,
				type: "message",
				name: incoming.id,
				interrupting: false,
				boundary: false
			};
		}
		this._simulator.signal({ element: outgoing });
	}
};
function first(arr) {
	return arr && arr[0];
}
function last(arr) {
	return arr && arr[arr.length - 1];
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/SubProcessBehavior.js
function SubProcessBehavior(simulator, activityBehavior, scopeBehavior, transactionBehavior, elementRegistry) {
	this._simulator = simulator;
	this._activityBehavior = activityBehavior;
	this._scopeBehavior = scopeBehavior;
	this._transactionBehavior = transactionBehavior;
	this._elementRegistry = elementRegistry;
	simulator.registerBehavior("bpmn:SubProcess", this);
	simulator.registerBehavior("bpmn:Transaction", this);
	simulator.registerBehavior("bpmn:AdHocSubProcess", this);
}
SubProcessBehavior.$inject = [
	"simulator",
	"activityBehavior",
	"scopeBehavior",
	"transactionBehavior",
	"elementRegistry"
];
SubProcessBehavior.prototype.signal = function(context) {
	this._start(context);
};
SubProcessBehavior.prototype.enter = function(context) {
	const { element } = context;
	const continueEvent = this._activityBehavior.waitAtElement(element);
	if (continueEvent) return this._activityBehavior.signalOnEvent(context, continueEvent);
	this._start(context);
};
SubProcessBehavior.prototype.exit = function(context) {
	const { scope } = context;
	const parentScope = scope.parent;
	if (parentScope.failInitiator === scope) parentScope.complete();
	this._activityBehavior.exit(context);
};
SubProcessBehavior.prototype._start = function(context) {
	const { element, startEvent, scope } = context;
	const targetScope = scope.parent;
	if (isEventSubProcess(element)) {
		if (!startEvent) throw new Error("missing <startEvent>: required for event sub-process");
	} else if (startEvent) throw new Error("unexpected <startEvent>: not allowed for sub-process");
	if (targetScope.destroyed) throw new Error(`target scope <${targetScope.id}> destroyed`);
	if (isTransaction(element)) this._transactionBehavior.setup(context);
	if (startEvent && isInterrupting(startEvent)) this._scopeBehavior.interrupt(targetScope, scope);
	const startNodes = this._findStarts(element, startEvent);
	for (const element of startNodes) if (isStartEvent(element)) this._simulator.signal({
		element,
		parentScope: scope,
		initiator: scope
	});
	else this._simulator.enter({
		element,
		scope,
		initiator: scope
	});
	if (!startNodes.length) this._simulator.exit(context);
};
SubProcessBehavior.prototype._findStarts = function(element, startEvent) {
	const isStartEvent = startEvent ? (node) => startEvent === node : (node) => isNoneStartEvent(node);
	return getChildren(element, this._elementRegistry).filter((node) => isStartEvent(node) || isImplicitStartEvent(node));
};
function isTransaction(element) {
	return is$1(element, "bpmn:Transaction");
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/TransactionBehavior.js
var CANCEL_EVENT = {
	type: "cancel",
	interrupting: true,
	boundary: false,
	persistent: true
};
function TransactionBehavior(simulator, scopeBehavior, elementRegistry) {
	this._simulator = simulator;
	this._scopeBehavior = scopeBehavior;
	this._elementRegistry = elementRegistry;
}
TransactionBehavior.$inject = [
	"simulator",
	"scopeBehavior",
	"elementRegistry"
];
TransactionBehavior.prototype.setup = function(context) {
	const { scope } = context;
	const cancelSubscription = this._simulator.subscribe(scope, CANCEL_EVENT, (initiator) => {
		cancelSubscription.remove();
		return this.cancel({
			scope,
			initiator
		});
	});
	const compensateEvent = {
		type: "compensate",
		ref: scope.element,
		persistent: true,
		traits: ScopeTraits.NOT_DEAD
	};
	const compensateSubscription = this._simulator.subscribe(scope, compensateEvent, (initiator) => {
		if (!scope.canceled) return this._simulator.trigger({
			event: CANCEL_EVENT,
			scope
		});
		compensateSubscription.remove();
		return this.compensate({
			scope,
			element: scope.element,
			initiator
		});
	});
};
TransactionBehavior.prototype.cancel = function(context) {
	const { scope, initiator } = context;
	if (scope.destroyed) return;
	scope.cancel(initiator);
	this._simulator.trigger({
		event: {
			type: "compensate",
			ref: scope.element
		},
		initiator,
		scope
	});
	return this._simulator.trigger({
		scope,
		initiator,
		event: CANCEL_EVENT
	});
};
TransactionBehavior.prototype.registerCompensation = function(scope) {
	const { element } = scope;
	const compensateStartEvents = getChildren(element, this._elementRegistry).filter(isEventSubProcess).map((element) => getChildren(element, this._elementRegistry).find((element) => isStartEvent(element) && isCompensationEvent(element))).filter((s) => s);
	const compensateBoundaryEvents = element.attachers.filter(isCompensationEvent);
	if (!compensateStartEvents.length && !compensateBoundaryEvents.length) return;
	const transactionScope = this.findTransactionScope(scope);
	if (!is$1(transactionScope.element, "bpmn:Transaction")) this.makeCompensable(transactionScope);
	for (const startEvent of compensateStartEvents) {
		const compensationEvent = {
			element: startEvent,
			type: "compensate",
			persistent: true,
			interrupting: true,
			ref: element,
			traits: ScopeTraits.NOT_DEAD
		};
		const compensateEventSub = startEvent.parent;
		const subscription = this._simulator.subscribe(scope, compensationEvent, (initiator) => {
			subscription.remove();
			return this._simulator.signal({
				initiator,
				element: compensateEventSub,
				startEvent,
				parentScope: scope
			});
		});
	}
	for (const boundaryEvent of compensateBoundaryEvents) {
		const compensationEvent = {
			element: boundaryEvent,
			type: "compensate",
			persistent: true,
			ref: element,
			traits: ScopeTraits.NOT_DEAD
		};
		const compensateActivity = boundaryEvent.outgoing.map((outgoing) => outgoing.target).find(isCompensationActivity);
		if (!compensateActivity) continue;
		const subscription = this._simulator.subscribe(transactionScope, compensationEvent, (initiator) => {
			subscription.remove();
			return this._simulator.enter({
				initiator,
				element: compensateActivity,
				scope: transactionScope
			});
		});
	}
};
TransactionBehavior.prototype.makeCompensable = function(scope) {
	if (scope.hasTrait(ScopeTraits.COMPENSABLE) || !scope.parent) return;
	const compensateEvent = {
		type: "compensate",
		ref: scope.element,
		interrupting: true,
		persistent: true,
		traits: ScopeTraits.NOT_DEAD
	};
	scope.compensable();
	const scopeSub = this._simulator.subscribe(scope, compensateEvent, (initiator) => {
		scopeSub.remove();
		scope.fail(initiator);
		this.compensate({
			scope,
			element: scope.element,
			initiator
		});
		this._scopeBehavior.tryExit(scope, initiator);
		return scope;
	});
	const parentScope = scope.parent;
	if (!parentScope) return;
	const parentSub = this._simulator.subscribe(parentScope, compensateEvent, (initiator) => {
		parentSub.remove();
		return this._simulator.trigger({
			scope,
			event: compensateEvent,
			initiator
		});
	});
	this.makeCompensable(parentScope);
};
TransactionBehavior.prototype.findTransactionScope = function(scope) {
	let parentScope = scope;
	while (parentScope) {
		const element = parentScope.element;
		if (is$1(element, "bpmn:SubProcess") && !isEventSubProcess(element)) return parentScope;
		if (isAny(element, [
			"bpmn:Transaction",
			"bpmn:Process",
			"bpmn:Participant"
		])) return parentScope;
		parentScope = parentScope.parent;
	}
	throw noTransactionContext(scope);
};
TransactionBehavior.prototype.compensate = function(context) {
	const { scope, element } = context;
	const compensateSubscriptions = filterSet(scope.subscriptions, (subscription) => eventsMatch({ type: "compensate" }, subscription.event));
	const localSubscriptions = compensateSubscriptions.filter((subscription) => subscription.event.ref === element);
	const otherSubscriptions = compensateSubscriptions.filter((subscription) => subscription.event.ref !== element);
	for (const subscription of localSubscriptions) this._scopeBehavior.preExit(scope, (initiator) => {
		return this._simulator.trigger(subscription);
	});
	for (const subscription of otherSubscriptions.reverse()) this._scopeBehavior.preExit(scope, (initiator) => {
		return this._simulator.trigger(subscription);
	});
};
function noTransactionContext(scope) {
	throw new Error(`no transaction context for <${scope.id}>`);
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/SequenceFlowBehavior.js
function SequenceFlowBehavior(simulator, scopeBehavior) {
	this._simulator = simulator;
	this._scopeBehavior = scopeBehavior;
	simulator.registerBehavior("bpmn:SequenceFlow", this);
}
SequenceFlowBehavior.prototype.enter = function(context) {
	this._simulator.exit(context);
};
SequenceFlowBehavior.prototype.exit = function(context) {
	const { element, scope } = context;
	this._simulator.enter({
		initiator: scope,
		element: element.target,
		scope: scope.parent
	});
};
SequenceFlowBehavior.$inject = ["simulator", "scopeBehavior"];
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/MessageFlowBehavior.js
function MessageFlowBehavior(simulator) {
	this._simulator = simulator;
	simulator.registerBehavior("bpmn:MessageFlow", this);
}
MessageFlowBehavior.$inject = ["simulator"];
MessageFlowBehavior.prototype.signal = function(context) {
	this._simulator.exit(context);
};
MessageFlowBehavior.prototype.exit = function(context) {
	const { element, scope: initiator } = context;
	const target = element.target;
	const event = isCatchEvent(target) ? target : {
		type: "message",
		element,
		name: element.id
	};
	const subscription = this._simulator.findSubscription({
		event,
		elements: [target, target.parent]
	});
	if (subscription) this._simulator.trigger({
		event,
		initiator,
		scope: subscription.scope
	});
};
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/EventBehaviors.js
function EventBehaviors(simulator, elementRegistry, scopeBehavior) {
	this._simulator = simulator;
	this._elementRegistry = elementRegistry;
	this._scopeBehavior = scopeBehavior;
}
EventBehaviors.$inject = [
	"simulator",
	"elementRegistry",
	"scopeBehavior"
];
EventBehaviors.prototype.get = function(element) {
	const entry = Object.entries({
		"bpmn:LinkEventDefinition": (context) => {
			const { element, scope } = context;
			const link = getLinkDefinition(element);
			const parentScope = scope.parent;
			const linkTargets = getChildren(parentScope.element, this._elementRegistry).filter((element) => isLinkCatch(element) && getLinkDefinition(element).name === link.name);
			for (const linkTarget of linkTargets) this._simulator.signal({
				element: linkTarget,
				parentScope,
				initiator: scope
			});
		},
		"bpmn:SignalEventDefinition": (context) => {
			const { element, scope } = context;
			const subscriptions = this._simulator.findSubscriptions({ event: element });
			const signaledScopes = new Set();
			for (const subscription of subscriptions) {
				const signaledScope = subscription.scope;
				if (signaledScopes.has(signaledScope)) continue;
				signaledScopes.add(signaledScope);
				this._simulator.trigger({
					event: element,
					scope: signaledScope,
					initiator: scope
				});
			}
		},
		"bpmn:EscalationEventDefinition": (context) => {
			const { element, scope } = context;
			const scopes = this._simulator.findScopes({
				subscribedTo: { event: element },
				trait: ScopeTraits.ACTIVE
			});
			let triggerScope = scope;
			while (triggerScope = triggerScope.parent) if (scopes.includes(triggerScope)) {
				this._simulator.trigger({
					event: element,
					scope: triggerScope,
					initiator: scope
				});
				break;
			}
		},
		"bpmn:ErrorEventDefinition": (context) => {
			const { element, scope } = context;
			const scopes = this._simulator.findScopes({
				subscribedTo: { event: element },
				trait: ScopeTraits.ACTIVE
			});
			let triggerScope = scope;
			while (triggerScope = triggerScope.parent) if (scopes.includes(triggerScope)) {
				this._simulator.trigger({
					event: element,
					scope: triggerScope,
					initiator: scope
				});
				break;
			}
		},
		"bpmn:TerminateEventDefinition": (context) => {
			const { scope } = context;
			this._scopeBehavior.terminate(scope.parent, scope);
		},
		"bpmn:CancelEventDefinition": (context) => {
			const { scope, element } = context;
			this._simulator.trigger({
				event: element,
				initiator: scope,
				scope: findSubscriptionScope(scope)
			});
		},
		"bpmn:CompensateEventDefinition": (context) => {
			const { scope, element } = context;
			return this._simulator.waitForScopes(scope, this._simulator.trigger({
				event: element,
				scope: findSubscriptionScope(scope)
			}));
		}
	}).find((entry) => isTypedEvent(element, entry[0]));
	return entry && entry[1];
};
function getLinkDefinition(element) {
	return getEventDefinition(element, "bpmn:LinkEventDefinition");
}
function findSubscriptionScope(scope) {
	while (isEventSubProcess(scope.parent.element)) scope = scope.parent;
	return scope.parent;
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/ScopeBehavior.js
var PRE_EXIT_EVENT = {
	type: "pre-exit",
	persistent: true,
	interrupting: true,
	boundary: false
};
var EXIT_EVENT = {
	type: "exit",
	interrupting: true,
	boundary: false,
	persistent: true
};
function ScopeBehavior(simulator) {
	this._simulator = simulator;
}
ScopeBehavior.$inject = ["simulator"];
ScopeBehavior.prototype.isFinished = function(scope, excludeScope = null) {
	excludeScope = matchScope(excludeScope);
	return scope.children.every((c) => c.destroyed || c.completed || excludeScope(c));
};
ScopeBehavior.prototype.destroyChildren = function(scope, initiator, excludeScope = null) {
	excludeScope = matchScope(excludeScope);
	scope.children.filter((c) => !c.destroyed && !excludeScope(c)).map((c) => {
		this._simulator.destroyScope(c, initiator);
	});
};
ScopeBehavior.prototype.terminate = function(scope, initiator) {
	this.destroyChildren(scope, initiator);
	scope.terminate(initiator);
	this.tryExit(scope, initiator);
};
ScopeBehavior.prototype.interrupt = function(scope, initiator) {
	this.destroyChildren(scope, initiator, initiator);
	scope.fail(initiator);
};
ScopeBehavior.prototype.tryExit = function(scope, initiator) {
	if (!scope) throw new Error("missing <scope>");
	if (!initiator) initiator = scope;
	if (!this.isFinished(scope, initiator)) return EXIT_EVENT;
	const preExitSubscriptions = this._simulator.findSubscriptions({
		event: PRE_EXIT_EVENT,
		scope
	});
	for (const subscription of preExitSubscriptions) {
		const { event, scope } = subscription;
		if (this._simulator.trigger({
			event,
			scope,
			initiator
		}).length) return EXIT_EVENT;
	}
	this._simulator.trigger({
		event: EXIT_EVENT,
		scope,
		initiator
	});
	this.exit({
		scope,
		initiator
	});
};
ScopeBehavior.prototype.exit = function(context) {
	const { scope, initiator } = context;
	if (!initiator) throw new Error("missing <initiator>");
	this._simulator.exit({
		element: scope.element,
		scope,
		initiator
	});
};
ScopeBehavior.prototype.preExit = function(scope, triggerFn) {
	const subscription = this._simulator.subscribe(scope, PRE_EXIT_EVENT, (initiator) => {
		subscription.remove();
		return triggerFn(initiator);
	});
	return subscription;
};
function matchScope(fnOrScope) {
	if (typeof fnOrScope === "function") return fnOrScope;
	return (scope) => scope === fnOrScope;
}
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/ProcessBehavior.js
function ProcessBehavior(simulator, scopeBehavior) {
	this._simulator = simulator;
	this._scopeBehavior = scopeBehavior;
	simulator.registerBehavior("bpmn:Process", this);
	simulator.registerBehavior("bpmn:Participant", this);
}
ProcessBehavior.prototype.signal = function(context) {
	const { element, startEvent, startNodes = this._findStarts(element, startEvent), scope } = context;
	if (!startNodes.length) throw new Error("missing <startNodes> or <startEvent>");
	for (const startNode of startNodes) if (isStartEvent(startNode)) this._simulator.signal({
		element: startNode,
		parentScope: scope
	});
	else this._simulator.enter({
		element: startNode,
		scope
	});
};
ProcessBehavior.prototype.exit = function(context) {
	const { scope, initiator } = context;
	this._scopeBehavior.destroyChildren(scope, initiator);
};
ProcessBehavior.prototype._findStarts = function(element, startEvent) {
	const isStartEvent = startEvent ? (node) => startEvent === node : (node) => isNoneStartEvent(node);
	return element.children.filter((node) => isStartEvent(node) || isImplicitStartEvent(node));
};
ProcessBehavior.$inject = ["simulator", "scopeBehavior"];
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/behaviors/index.js
var behaviors_default$1 = {
	__init__: [
		"startEventBehavior",
		"endEventBehavior",
		"boundaryEventBehavior",
		"intermediateCatchEventBehavior",
		"intermediateThrowEventBehavior",
		"exclusiveGatewayBehavior",
		"parallelGatewayBehavior",
		"eventBasedGatewayBehavior",
		"inclusiveGatewayBehavior",
		"subProcessBehavior",
		"sequenceFlowBehavior",
		"messageFlowBehavior",
		"processBehavior"
	],
	startEventBehavior: ["type", StartEventBehavior],
	endEventBehavior: ["type", EndEventBehavior],
	boundaryEventBehavior: ["type", BoundaryEventBehavior],
	intermediateCatchEventBehavior: ["type", IntermediateCatchEventBehavior],
	intermediateThrowEventBehavior: ["type", IntermediateThrowEventBehavior],
	exclusiveGatewayBehavior: ["type", ExclusiveGatewayBehavior],
	parallelGatewayBehavior: ["type", ParallelGatewayBehavior],
	eventBasedGatewayBehavior: ["type", EventBasedGatewayBehavior],
	inclusiveGatewayBehavior: ["type", InclusiveGatewayBehavior],
	activityBehavior: ["type", ActivityBehavior],
	subProcessBehavior: ["type", SubProcessBehavior],
	sequenceFlowBehavior: ["type", SequenceFlowBehavior],
	messageFlowBehavior: ["type", MessageFlowBehavior],
	eventBehaviors: ["type", EventBehaviors],
	scopeBehavior: ["type", ScopeBehavior],
	processBehavior: ["type", ProcessBehavior],
	transactionBehavior: ["type", TransactionBehavior]
};
// ../../node_modules/bpmn-js-token-simulation/lib/simulator/index.js
var HIGH_PRIORITY$3 = 5e3;
var simulator_default = {
	__depends__: [behaviors_default$1],
	__init__: [[
		"eventBus",
		"simulator",
		function(eventBus, simulator) {
			eventBus.on(["tokenSimulation.toggleMode", "tokenSimulation.resetSimulation"], HIGH_PRIORITY$3, (event) => {
				simulator.reset();
			});
		}
	]],
	simulator: ["type", Simulator]
};
// ../../node_modules/bpmn-js-token-simulation/lib/animation/behaviors/AnimatedMessageFlowBehavior.js
function AnimatedMessageFlowBehavior(injector, animation) {
	injector.invoke(MessageFlowBehavior, this);
	this._animation = animation;
}
e(AnimatedMessageFlowBehavior, MessageFlowBehavior);
AnimatedMessageFlowBehavior.$inject = ["injector", "animation"];
AnimatedMessageFlowBehavior.prototype.signal = function(context) {
	const { element, scope } = context;
	this._animation.animate(element, scope, () => {
		MessageFlowBehavior.prototype.signal.call(this, context);
	});
};
// ../../node_modules/bpmn-js-token-simulation/lib/animation/behaviors/AnimatedSequenceFlowBehavior.js
function AnimatedSequenceFlowBehavior(injector, animation) {
	injector.invoke(SequenceFlowBehavior, this);
	this._animation = animation;
}
e(AnimatedSequenceFlowBehavior, SequenceFlowBehavior);
AnimatedSequenceFlowBehavior.$inject = ["injector", "animation"];
AnimatedSequenceFlowBehavior.prototype.enter = function(context) {
	const { element, scope } = context;
	this._animation.animate(element, scope, () => {
		SequenceFlowBehavior.prototype.enter.call(this, context);
	});
};
// ../../node_modules/bpmn-js-token-simulation/lib/animation/behaviors/index.js
var behaviors_default = {
	sequenceFlowBehavior: ["type", AnimatedSequenceFlowBehavior],
	messageFlowBehavior: ["type", AnimatedMessageFlowBehavior]
};
// ../../node_modules/bpmn-js-token-simulation/lib/util/EventHelper.js
var TOGGLE_MODE_EVENT = "tokenSimulation.toggleMode";
var PLAY_SIMULATION_EVENT = "tokenSimulation.playSimulation";
var PAUSE_SIMULATION_EVENT = "tokenSimulation.pauseSimulation";
var RESET_SIMULATION_EVENT = "tokenSimulation.resetSimulation";
var ANIMATION_CREATED_EVENT = "tokenSimulation.animationCreated";
var ANIMATION_SPEED_CHANGED_EVENT = "tokenSimulation.animationSpeedChanged";
var ELEMENT_CHANGED_EVENT = "tokenSimulation.simulator.elementChanged";
var SCOPE_DESTROYED_EVENT = "tokenSimulation.simulator.destroyScope";
var SCOPE_CHANGED_EVENT = "tokenSimulation.simulator.scopeChanged";
var SCOPE_CREATE_EVENT = "tokenSimulation.simulator.createScope";
var SCOPE_FILTER_CHANGED_EVENT = "tokenSimulation.scopeFilterChanged";
var TRACE_EVENT = "tokenSimulation.simulator.trace";
// ../../node_modules/bpmn-js-token-simulation/lib/features/scope-filter/ScopeFilter.js
var DEFAULT_SCOPE_FILTER = (s) => true;
function ScopeFilter(eventBus, simulator) {
	this._eventBus = eventBus;
	this._simulator = simulator;
	this._filter = DEFAULT_SCOPE_FILTER;
	eventBus.on([TOGGLE_MODE_EVENT, RESET_SIMULATION_EVENT], () => {
		this._filter = DEFAULT_SCOPE_FILTER;
	});
	eventBus.on(SCOPE_DESTROYED_EVENT, (event) => {
		const { scope } = event;
		if (this._scope === scope && scope.parent) this.toggle(scope.parent);
	});
	eventBus.on(SCOPE_CREATE_EVENT, (event) => {
		const { scope } = event;
		if (!scope.parent && this._scope && !isAncestor$1(this._scope, scope)) this.toggle(null);
	});
}
ScopeFilter.prototype.toggle = function(scope) {
	const setFilter = this._scope !== scope;
	this._scope = setFilter ? scope : null;
	this._filter = this._scope ? (s) => isAncestor$1(this._scope, s) : (s) => true;
	this._eventBus.fire(SCOPE_FILTER_CHANGED_EVENT, {
		filter: this._filter,
		scope: this._scope
	});
};
ScopeFilter.prototype.isShown = function(scope) {
	if (typeof scope === "string") scope = this._simulator.findScope((s) => s.id === scope);
	return scope && this._filter(scope);
};
ScopeFilter.prototype.isFocused = function(scope) {
	const id = scope.id || scope;
	return this._scope?.id === id;
};
ScopeFilter.prototype.findScope = function(options) {
	return this._simulator.findScopes(options).filter((s) => this.isShown(s))[0];
};
ScopeFilter.$inject = ["eventBus", "simulator"];
function isAncestor$1(parent, scope) {
	do
		if (parent === scope) return true;
	while (scope = scope.parent);
	return false;
}
// ../../node_modules/bpmn-js-token-simulation/lib/features/scope-filter/index.js
var scope_filter_default = { scopeFilter: ["type", ScopeFilter] };
// ../../node_modules/bpmn-js-token-simulation/lib/features/simulation-styles/SimulationStyles.js
var CONTAINER_CLASS = "bts-container";
function SimulationStyles(canvas) {
	this._canvas = canvas;
	this._cache = {};
	classes(canvas.getContainer()).add(CONTAINER_CLASS);
}
SimulationStyles.$inject = ["canvas"];
SimulationStyles.prototype.get = function(prop) {
	const cachedValue = this._cache[prop];
	if (cachedValue) return cachedValue;
	if (!this._computedStyle) this._computedStyle = this._getComputedStyle();
	return this._cache[prop] = this._computedStyle.getPropertyValue(prop).trim();
};
SimulationStyles.prototype._getComputedStyle = function() {
	return (typeof getComputedStyle === "function" ? getComputedStyle : getComputedStyleMock)(this._canvas.getContainer());
};
function getComputedStyleMock() {
	return { getPropertyValue() {
		return "";
	} };
}
// ../../node_modules/bpmn-js-token-simulation/lib/features/simulation-styles/index.js
var simulation_styles_default = {
	__init__: ["simulationStyles"],
	simulationStyles: ["type", SimulationStyles]
};
// ../../node_modules/bpmn-js-token-simulation/lib/animation/Animation.js
var DEFAULT_PRIMARY_COLOR$1 = "--token-simulation-primary";
var DEFAULT_AUXILIARY_COLOR$1 = "--token-simulation-control-surface";
function noop() {}
function getSegmentEasing(index, waypoints) {
	if (waypoints.length === 2) return EASE_IN_OUT;
	if (index === 1) return EASE_IN;
	if (index === waypoints.length - 1) return EASE_OUT;
	return EASE_LINEAR;
}
var EASE_LINEAR = function(pos) {
	return pos;
};
var EASE_IN = function(pos) {
	return -Math.cos(pos * Math.PI / 2) + 1;
};
var EASE_OUT = function(pos) {
	return Math.sin(pos * Math.PI / 2);
};
var EASE_IN_OUT = function(pos) {
	return -Math.cos(pos * Math.PI) / 2 + .5;
};
var TOKEN_SIZE = 20;
function Animation(config, canvas, eventBus, scopeFilter, simulationStyles) {
	this._eventBus = eventBus;
	this._scopeFilter = scopeFilter;
	this._canvas = canvas;
	this._simulationStyles = simulationStyles;
	this._randomize = config && config.randomize !== false;
	this._animations = new Set();
	this._speed = 1;
	eventBus.on(["diagram.destroy", RESET_SIMULATION_EVENT], () => {
		this.clearAnimations();
	});
	eventBus.on(PAUSE_SIMULATION_EVENT, () => {
		this.pause();
	});
	eventBus.on(PLAY_SIMULATION_EVENT, () => {
		this.play();
	});
	eventBus.on(SCOPE_FILTER_CHANGED_EVENT, (event) => {
		this.each((animation) => {
			if (this._scopeFilter.isShown(animation.scope)) animation.show();
			else animation.hide();
		});
	});
	eventBus.on(SCOPE_DESTROYED_EVENT, (event) => {
		const { scope } = event;
		this.clearAnimations(scope);
	});
}
Animation.prototype.animate = function(connection, scope, done) {
	this.createAnimation(connection, scope, done);
};
Animation.prototype.pause = function() {
	this.each((animation) => animation.pause());
};
Animation.prototype.play = function() {
	this.each((animation) => animation.play());
};
Animation.prototype.each = function(fn) {
	this._animations.forEach(fn);
};
Animation.prototype.createAnimation = function(connection, scope, done = noop) {
	const group = this._getGroup(scope);
	if (!group) return;
	const animation = new TokenAnimation(this._createTokenGfx(group, scope), connection.waypoints, this._randomize, () => {
		this._clearAnimation(animation);
		done();
	});
	animation.setSpeed(this.getAnimationSpeed());
	if (!this._scopeFilter.isShown(scope)) animation.hide();
	animation.scope = scope;
	animation.element = connection;
	this._animations.add(animation);
	this._eventBus.fire(ANIMATION_CREATED_EVENT, { animation });
	animation.play();
	return animation;
};
Animation.prototype.setAnimationSpeed = function(speed) {
	this._speed = speed;
	this.each((animation) => animation.setSpeed(speed));
	this._eventBus.fire(ANIMATION_SPEED_CHANGED_EVENT, { speed });
};
Animation.prototype.getAnimationSpeed = function() {
	return this._speed;
};
Animation.prototype.clearAnimations = function(scope) {
	this.each((animation) => {
		if (!scope || animation.scope === scope) this._clearAnimation(animation);
	});
};
Animation.prototype._clearAnimation = function(animation) {
	animation.remove();
	this._animations.delete(animation);
};
Animation.prototype._createTokenGfx = function(group, scope) {
	const parent = create(this._getTokenSVG(scope).trim());
	return appendTo(parent, group);
};
Animation.prototype._getTokenSVG = function(scope) {
	const colors = scope.colors || {
		primary: this._simulationStyles.get(DEFAULT_PRIMARY_COLOR$1),
		auxiliary: this._simulationStyles.get(DEFAULT_AUXILIARY_COLOR$1)
	};
	return `
    <g class="bts-token">
      <circle
        class="bts-circle"
        r="${TOKEN_SIZE / 2}"
        cx="${TOKEN_SIZE / 2}"
        cy="${TOKEN_SIZE / 2}"
        fill="${colors.primary}"
      />
      <text
        class="bts-text"
        transform="translate(10, 14)"
        text-anchor="middle"
        fill="${colors.auxiliary}"
      >1</text>
    </g>
  `;
};
Animation.prototype._getGroup = function(scope) {
	var canvas = this._canvas;
	var layer, root;
	if ("findRoot" in canvas) {
		root = canvas.findRoot(scope.element);
		layer = canvas._findPlaneForRoot(root).layer;
	} else layer = query(".viewport", canvas._svg);
	var group = query(".bts-animation-tokens", layer);
	if (!group) {
		group = create("<g class=\"bts-animation-tokens\" />");
		appendTo(group, layer);
	}
	return group;
};
Animation.$inject = [
	"config.animation",
	"canvas",
	"eventBus",
	"scopeFilter",
	"simulationStyles"
];
function TokenAnimation(gfx, waypoints, randomize, done) {
	this.gfx = gfx;
	this.waypoints = waypoints;
	this.done = done;
	this.randomize = randomize;
	this._paused = true;
	this._t = 0;
	this._parts = [];
	this.create();
}
TokenAnimation.prototype.pause = function() {
	this._paused = true;
};
TokenAnimation.prototype.play = function() {
	if (this._paused) {
		this._paused = false;
		this.tick(0);
	}
	this.schedule();
};
TokenAnimation.prototype.schedule = function() {
	if (this._paused) return;
	if (this._scheduled) return;
	const last = Date.now();
	this._scheduled = true;
	requestAnimationFrame(() => {
		this._scheduled = false;
		if (this._paused) return;
		this.tick((Date.now() - last) * this._speed);
		this.schedule();
	});
};
TokenAnimation.prototype.tick = function(tElapsed) {
	const t = this._t = this._t + tElapsed;
	const part = this._parts.find((p) => p.startTime <= t && p.endTime > t);
	if (!part) return this.completed();
	const segmentTime = t - part.startTime;
	const segmentLength = part.length * part.easing(segmentTime / part.duration);
	const currentLength = part.startLength + segmentLength;
	const point = this._path.getPointAtLength(currentLength);
	this.move(point.x, point.y);
};
TokenAnimation.prototype.move = function(x, y) {
	attr(this.gfx, "transform", `translate(${x}, ${y})`);
};
TokenAnimation.prototype.create = function() {
	const waypoints = this.waypoints;
	const parts = waypoints.reduce((parts, point, index) => {
		const lastPoint = waypoints[index - 1];
		if (lastPoint) {
			const lastPart = parts[parts.length - 1];
			const startLength = lastPart && lastPart.endLength || 0;
			const length = distance(lastPoint, point);
			parts.push({
				startLength,
				endLength: startLength + length,
				length,
				easing: getSegmentEasing(index, waypoints)
			});
		}
		return parts;
	}, []);
	const totalLength = parts.reduce(function(length, part) {
		return length + part.length;
	}, 0);
	const d = waypoints.reduce((d, waypoint, index) => {
		const x = waypoint.x - TOKEN_SIZE / 2, y = waypoint.y - TOKEN_SIZE / 2;
		d.push([
			index > 0 ? "L" : "M",
			x,
			y
		]);
		return d;
	}, []).flat().join(" ");
	const totalDuration = getAnimationDuration(totalLength, this._randomize);
	this._parts = parts.reduce((parts, part, index) => {
		const duration = totalDuration / totalLength * part.length;
		const startTime = index > 0 ? parts[index - 1].endTime : 0;
		const endTime = startTime + duration;
		return [...parts, {
			...part,
			startTime,
			endTime,
			duration
		}];
	}, []);
	this._path = create(`<path d="${d}" />`);
	this._t = 0;
};
TokenAnimation.prototype.show = function() {
	attr(this.gfx, "display", "");
};
TokenAnimation.prototype.hide = function() {
	attr(this.gfx, "display", "none");
};
TokenAnimation.prototype.completed = function() {
	this.done();
};
TokenAnimation.prototype.remove = function() {
	this.pause();
	remove$2(this.gfx);
};
TokenAnimation.prototype.setSpeed = function(speed) {
	this._speed = speed;
};
function getAnimationDuration(length, randomize = false) {
	return Math.log(length) * (randomize ? randomBetween(250, 300) : 250);
}
function randomBetween(min, max) {
	return min + Math.floor(Math.random() * (max - min));
}
function distance(a, b) {
	return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2));
}
// ../../node_modules/bpmn-js-token-simulation/lib/animation/index.js
var animation_default = {
	__depends__: [
		simulator_default,
		behaviors_default,
		scope_filter_default,
		simulation_styles_default
	],
	animation: ["type", Animation]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/colored-scopes/ColoredScopes.js
var import_randomColor = __toESM(__commonJSMin(((exports, module, this$1) => {
	var define;
	(function(root, factory) {
		if (typeof exports === "object") {
			var randomColor = factory();
			if (typeof module === "object" && module && module.exports) exports = module.exports = randomColor;
			exports.randomColor = randomColor;
		} else if (typeof define === "function" && define.amd) define([], factory);
		else root.randomColor = factory();
	})(this$1, function() {
		var seed = null;
		var colorDictionary = {};
		loadColorBounds();
		var colorRanges = [];
		var randomColor = function(options) {
			options = options || {};
			if (options.seed !== void 0 && options.seed !== null && options.seed === parseInt(options.seed, 10)) seed = options.seed;
			else if (typeof options.seed === "string") seed = stringToInteger(options.seed);
			else if (options.seed !== void 0 && options.seed !== null) throw new TypeError("The seed value must be an integer or string");
			else seed = null;
			var H, S, B;
			if (options.count !== null && options.count !== void 0) {
				var totalColors = options.count, colors = [];
				for (var i = 0; i < options.count; i++) colorRanges.push(false);
				options.count = null;
				while (totalColors > colors.length) {
					var color = randomColor(options);
					if (seed !== null) options.seed = seed;
					colors.push(color);
				}
				options.count = totalColors;
				return colors;
			}
			H = pickHue(options);
			S = pickSaturation(H, options);
			B = pickBrightness(H, S, options);
			return setFormat([
				H,
				S,
				B
			], options);
		};
		function pickHue(options) {
			if (colorRanges.length > 0) {
				var hueRange = getRealHueRange(options.hue);
				var hue = randomWithin(hueRange);
				var step = (hueRange[1] - hueRange[0]) / colorRanges.length;
				var j = parseInt((hue - hueRange[0]) / step);
				if (colorRanges[j] === true) j = (j + 2) % colorRanges.length;
				else colorRanges[j] = true;
				hueRange = [(hueRange[0] + j * step) % 359, (hueRange[0] + (j + 1) * step) % 359];
				hue = randomWithin(hueRange);
				if (hue < 0) hue = 360 + hue;
				return hue;
			} else {
				var hueRange = getHueRange(options.hue);
				hue = randomWithin(hueRange);
				if (hue < 0) hue = 360 + hue;
				return hue;
			}
		}
		function pickSaturation(hue, options) {
			if (options.hue === "monochrome") return 0;
			if (options.luminosity === "random") return randomWithin([0, 100]);
			var saturationRange = getSaturationRange(hue);
			var sMin = saturationRange[0], sMax = saturationRange[1];
			switch (options.luminosity) {
				case "bright":
					sMin = 55;
					break;
				case "dark":
					sMin = sMax - 10;
					break;
				case "light": sMax = 55;
			}
			return randomWithin([sMin, sMax]);
		}
		function pickBrightness(H, S, options) {
			var bMin = getMinimumBrightness(H, S), bMax = 100;
			switch (options.luminosity) {
				case "dark":
					bMax = bMin + 20;
					break;
				case "light":
					bMin = (bMax + bMin) / 2;
					break;
				case "random":
					bMin = 0;
					bMax = 100;
			}
			return randomWithin([bMin, bMax]);
		}
		function setFormat(hsv, options) {
			switch (options.format) {
				case "hsvArray": return hsv;
				case "hslArray": return HSVtoHSL(hsv);
				case "hsl":
					var hsl = HSVtoHSL(hsv);
					return "hsl(" + hsl[0] + ", " + hsl[1] + "%, " + hsl[2] + "%)";
				case "hsla":
					var hslColor = HSVtoHSL(hsv);
					var alpha = options.alpha || Math.random();
					return "hsla(" + hslColor[0] + ", " + hslColor[1] + "%, " + hslColor[2] + "%, " + alpha + ")";
				case "rgbArray": return HSVtoRGB(hsv);
				case "rgb": return "rgb(" + HSVtoRGB(hsv).join(", ") + ")";
				case "rgba":
					var rgbColor = HSVtoRGB(hsv);
					var alpha = options.alpha || Math.random();
					return "rgba(" + rgbColor.join(", ") + ", " + alpha + ")";
				default: return HSVtoHex(hsv);
			}
		}
		function getMinimumBrightness(H, S) {
			var lowerBounds = getColorInfo(H).lowerBounds;
			for (var i = 0; i < lowerBounds.length - 1; i++) {
				var s1 = lowerBounds[i][0], v1 = lowerBounds[i][1];
				var s2 = lowerBounds[i + 1][0], v2 = lowerBounds[i + 1][1];
				if (S >= s1 && S <= s2) {
					var m = (v2 - v1) / (s2 - s1), b = v1 - m * s1;
					return m * S + b;
				}
			}
			return 0;
		}
		function getHueRange(colorInput) {
			if (typeof parseInt(colorInput) === "number") {
				var number = parseInt(colorInput);
				if (number < 360 && number > 0) return [number, number];
			}
			if (typeof colorInput === "string") {
				if (colorDictionary[colorInput]) {
					var color = colorDictionary[colorInput];
					if (color.hueRange) return color.hueRange;
				} else if (colorInput.match(/^#?([0-9A-F]{3}|[0-9A-F]{6})$/i)) {
					var hue = HexToHSB(colorInput)[0];
					return [hue, hue];
				}
			}
			return [0, 360];
		}
		function getSaturationRange(hue) {
			return getColorInfo(hue).saturationRange;
		}
		function getColorInfo(hue) {
			if (hue >= 334 && hue <= 360) hue -= 360;
			for (var colorName in colorDictionary) {
				var color = colorDictionary[colorName];
				if (color.hueRange && hue >= color.hueRange[0] && hue <= color.hueRange[1]) return colorDictionary[colorName];
			}
			return "Color not found";
		}
		function randomWithin(range) {
			if (seed === null) {
				var golden_ratio = .618033988749895;
				var r = Math.random();
				r += golden_ratio;
				r %= 1;
				return Math.floor(range[0] + r * (range[1] + 1 - range[0]));
			} else {
				var max = range[1] || 1;
				var min = range[0] || 0;
				seed = (seed * 9301 + 49297) % 233280;
				var rnd = seed / 233280;
				return Math.floor(min + rnd * (max - min));
			}
		}
		function HSVtoHex(hsv) {
			var rgb = HSVtoRGB(hsv);
			function componentToHex(c) {
				var hex = c.toString(16);
				return hex.length == 1 ? "0" + hex : hex;
			}
			return "#" + componentToHex(rgb[0]) + componentToHex(rgb[1]) + componentToHex(rgb[2]);
		}
		function defineColor(name, hueRange, lowerBounds) {
			var sMin = lowerBounds[0][0], sMax = lowerBounds[lowerBounds.length - 1][0], bMin = lowerBounds[lowerBounds.length - 1][1], bMax = lowerBounds[0][1];
			colorDictionary[name] = {
				hueRange,
				lowerBounds,
				saturationRange: [sMin, sMax],
				brightnessRange: [bMin, bMax]
			};
		}
		function loadColorBounds() {
			defineColor("monochrome", null, [[0, 0], [100, 0]]);
			defineColor("red", [-26, 18], [
				[20, 100],
				[30, 92],
				[40, 89],
				[50, 85],
				[60, 78],
				[70, 70],
				[80, 60],
				[90, 55],
				[100, 50]
			]);
			defineColor("orange", [18, 46], [
				[20, 100],
				[30, 93],
				[40, 88],
				[50, 86],
				[60, 85],
				[70, 70],
				[100, 70]
			]);
			defineColor("yellow", [46, 62], [
				[25, 100],
				[40, 94],
				[50, 89],
				[60, 86],
				[70, 84],
				[80, 82],
				[90, 80],
				[100, 75]
			]);
			defineColor("green", [62, 178], [
				[30, 100],
				[40, 90],
				[50, 85],
				[60, 81],
				[70, 74],
				[80, 64],
				[90, 50],
				[100, 40]
			]);
			defineColor("blue", [178, 257], [
				[20, 100],
				[30, 86],
				[40, 80],
				[50, 74],
				[60, 60],
				[70, 52],
				[80, 44],
				[90, 39],
				[100, 35]
			]);
			defineColor("purple", [257, 282], [
				[20, 100],
				[30, 87],
				[40, 79],
				[50, 70],
				[60, 65],
				[70, 59],
				[80, 52],
				[90, 45],
				[100, 42]
			]);
			defineColor("pink", [282, 334], [
				[20, 100],
				[30, 90],
				[40, 86],
				[60, 84],
				[80, 80],
				[90, 75],
				[100, 73]
			]);
		}
		function HSVtoRGB(hsv) {
			var h = hsv[0];
			if (h === 0) h = 1;
			if (h === 360) h = 359;
			h = h / 360;
			var s = hsv[1] / 100, v = hsv[2] / 100;
			var h_i = Math.floor(h * 6), f = h * 6 - h_i, p = v * (1 - s), q = v * (1 - f * s), t = v * (1 - (1 - f) * s), r = 256, g = 256, b = 256;
			switch (h_i) {
				case 0:
					r = v;
					g = t;
					b = p;
					break;
				case 1:
					r = q;
					g = v;
					b = p;
					break;
				case 2:
					r = p;
					g = v;
					b = t;
					break;
				case 3:
					r = p;
					g = q;
					b = v;
					break;
				case 4:
					r = t;
					g = p;
					b = v;
					break;
				case 5:
					r = v;
					g = p;
					b = q;
			}
			return [
				Math.floor(r * 255),
				Math.floor(g * 255),
				Math.floor(b * 255)
			];
		}
		function HexToHSB(hex) {
			hex = hex.replace(/^#/, "");
			hex = hex.length === 3 ? hex.replace(/(.)/g, "$1$1") : hex;
			var red = parseInt(hex.substr(0, 2), 16) / 255, green = parseInt(hex.substr(2, 2), 16) / 255, blue = parseInt(hex.substr(4, 2), 16) / 255;
			var cMax = Math.max(red, green, blue), delta = cMax - Math.min(red, green, blue), saturation = cMax ? delta / cMax : 0;
			switch (cMax) {
				case red: return [
					60 * ((green - blue) / delta % 6) || 0,
					saturation,
					cMax
				];
				case green: return [
					60 * ((blue - red) / delta + 2) || 0,
					saturation,
					cMax
				];
				case blue: return [
					60 * ((red - green) / delta + 4) || 0,
					saturation,
					cMax
				];
			}
		}
		function HSVtoHSL(hsv) {
			var h = hsv[0], s = hsv[1] / 100, v = hsv[2] / 100, k = (2 - s) * v;
			return [
				h,
				Math.round(s * v / (k < 1 ? k : 2 - k) * 1e4) / 100,
				k / 2 * 100
			];
		}
		function stringToInteger(string) {
			var total = 0;
			for (var i = 0; i !== string.length; i++) {
				if (total >= Number.MAX_SAFE_INTEGER) break;
				total += string.charCodeAt(i);
			}
			return total;
		}
		function getRealHueRange(colorHue) {
			if (!isNaN(colorHue)) {
				var number = parseInt(colorHue);
				if (number < 360 && number > 0) return getColorInfo(colorHue).hueRange;
			} else if (typeof colorHue === "string") {
				if (colorDictionary[colorHue]) {
					var color = colorDictionary[colorHue];
					if (color.hueRange) return color.hueRange;
				} else if (colorHue.match(/^#?([0-9A-F]{3}|[0-9A-F]{6})$/i)) return getColorInfo(HexToHSB(colorHue)[0]).hueRange;
			}
			return [0, 360];
		}
		return randomColor;
	});
}))());
var HIGH_PRIORITY$2 = 1500;
function ColoredScopes(eventBus) {
	const colors = (0, import_randomColor.default)({ count: 60 }).filter((c) => getContrastYIQ(c.substring(1)) < 200);
	function getContrastYIQ(hexcolor) {
		var r = parseInt(hexcolor.substr(0, 2), 16);
		var g = parseInt(hexcolor.substr(2, 2), 16);
		var b = parseInt(hexcolor.substr(4, 2), 16);
		return (r * 299 + g * 587 + b * 114) / 1e3;
	}
	let colorsIdx = 0;
	function getColors(scope) {
		const { element } = scope;
		if (element && element.type === "bpmn:MessageFlow") return {
			primary: "#999",
			auxiliary: "#FFF"
		};
		if (scope.parent) return scope.parent.colors;
		const primary = colors[colorsIdx++ % colors.length];
		return {
			primary,
			auxiliary: getContrastYIQ(primary) >= 128 ? "#111" : "#fff"
		};
	}
	eventBus.on(SCOPE_CREATE_EVENT, HIGH_PRIORITY$2, (event) => {
		const { scope } = event;
		scope.colors = getColors(scope);
	});
}
ColoredScopes.$inject = ["eventBus"];
// ../../node_modules/bpmn-js-token-simulation/lib/features/colored-scopes/index.js
var colored_scopes_default = {
	__init__: ["coloredScopes"],
	coloredScopes: ["type", ColoredScopes]
};
// ../../node_modules/bpmn-js-token-simulation/lib/icons/index.js
var LogSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M12.83 352h262.34A12.82 12.82 0 0 0 288 339.17v-38.34A12.82 12.82 0 0 0 275.17 288H12.83A12.82 12.82 0 0 0 0 300.83v38.34A12.82 12.82 0 0 0 12.83 352zm0-256h262.34A12.82 12.82 0 0 0 288 83.17V44.83A12.82 12.82 0 0 0 275.17 32H12.83A12.82 12.82 0 0 0 0 44.83v38.34A12.82 12.82 0 0 0 12.83 96zM432 160H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h416a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16zm0 256H16a16 16 0 0 0-16 16v32a16 16 0 0 0 16 16h416a16 16 0 0 0 16-16v-32a16 16 0 0 0-16-16z\"/></svg>";
var AngleRightSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 256 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M224.3 273l-136 136c-9.4 9.4-24.6 9.4-33.9 0l-22.6-22.6c-9.4-9.4-9.4-24.6 0-33.9l96.4-96.4-96.4-96.4c-9.4-9.4-9.4-24.6 0-33.9L54.3 103c9.4-9.4 24.6-9.4 33.9 0l136 136c9.5 9.4 9.5 24.6.1 34z\"/></svg>";
var CheckCircleSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z\"/></svg>";
var ForkSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 384 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M384 144c0-44.2-35.8-80-80-80s-80 35.8-80 80c0 36.4 24.3 67.1 57.5 76.8-.6 16.1-4.2 28.5-11 36.9-15.4 19.2-49.3 22.4-85.2 25.7-28.2 2.6-57.4 5.4-81.3 16.9v-144c32.5-10.2 56-40.5 56-76.3 0-44.2-35.8-80-80-80S0 35.8 0 80c0 35.8 23.5 66.1 56 76.3v199.3C23.5 365.9 0 396.2 0 432c0 44.2 35.8 80 80 80s80-35.8 80-80c0-34-21.2-63.1-51.2-74.6 3.1-5.2 7.8-9.8 14.9-13.4 16.2-8.2 40.4-10.4 66.1-12.8 42.2-3.9 90-8.4 118.2-43.4 14-17.4 21.1-39.8 21.6-67.9 31.6-10.8 54.4-40.7 54.4-75.9zM80 64c8.8 0 16 7.2 16 16s-7.2 16-16 16-16-7.2-16-16 7.2-16 16-16zm0 384c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zm224-320c8.8 0 16 7.2 16 16s-7.2 16-16 16-16-7.2-16-16 7.2-16 16-16z\"/></svg>";
var ExclamationTriangleSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 576 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M569.517 440.013C587.975 472.007 564.806 512 527.94 512H48.054c-36.937 0-59.999-40.055-41.577-71.987L246.423 23.985c18.467-32.009 64.72-31.951 83.154 0l239.94 416.028zM288 354c-25.405 0-46 20.595-46 46s20.595 46 46 46 46-20.595 46-46-20.595-46-46-46zm-43.673-165.346l7.418 136c.347 6.364 5.609 11.346 11.982 11.346h48.546c6.373 0 11.635-4.982 11.982-11.346l7.418-136c.375-6.874-5.098-12.654-11.982-12.654h-63.383c-6.884 0-12.356 5.78-11.981 12.654z\"/></svg>";
var InfoSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 192 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M20 424.229h20V279.771H20c-11.046 0-20-8.954-20-20V212c0-11.046 8.954-20 20-20h112c11.046 0 20 8.954 20 20v212.229h20c11.046 0 20 8.954 20 20V492c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20v-47.771c0-11.046 8.954-20 20-20zM96 0C56.235 0 24 32.235 24 72s32.235 72 72 72 72-32.235 72-72S135.764 0 96 0z\"/></svg>";
var PauseSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z\"/></svg>";
var RemovePauseSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 580.5 448\">\n  <path fill=\"currentColor\" d=\"M112 0C85 0 64 22 64 48v196l192-89V48c0-26-22-48-48-48zm256 0c-27 0-48 22-48 48v77l190-89c-5-21-24-36-46-36Zm144 105-192 89v70l192-89zM256 224 64 314v70l192-90zm256 21-192 89v66c0 27 21 48 48 48h96c26 0 48-21 48-48zM256 364 89 442c7 4 14 6 23 6h96c26 0 48-21 48-48z\"/>\n  <rect fill=\"currentColor\" width=\"63.3\" height=\"618.2\" x=\"311.5\" y=\"-469.4\" transform=\"rotate(65)\" rx=\"10\"/>\n</svg>\n";
var PlaySVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 448 512\"><!-- Adapted from Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z\"/></svg>";
var ResetSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M440.65 12.57l4 82.77A247.16 247.16 0 0 0 255.83 8C134.73 8 33.91 94.92 12.29 209.82A12 12 0 0 0 24.09 224h49.05a12 12 0 0 0 11.67-9.26 175.91 175.91 0 0 1 317-56.94l-101.46-4.86a12 12 0 0 0-12.57 12v47.41a12 12 0 0 0 12 12H500a12 12 0 0 0 12-12V12a12 12 0 0 0-12-12h-47.37a12 12 0 0 0-11.98 12.57zM255.83 432a175.61 175.61 0 0 1-146-77.8l101.8 4.87a12 12 0 0 0 12.57-12v-47.4a12 12 0 0 0-12-12H12a12 12 0 0 0-12 12V500a12 12 0 0 0 12 12h47.35a12 12 0 0 0 12-12.6l-4.15-82.57A247.17 247.17 0 0 0 255.83 504c121.11 0 221.93-86.92 243.55-201.82a12 12 0 0 0-11.8-14.18h-49.05a12 12 0 0 0-11.67 9.26A175.86 175.86 0 0 1 255.83 432z\"/></svg>";
var TachometerSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 576 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M288 32C128.94 32 0 160.94 0 320c0 52.8 14.25 102.26 39.06 144.8 5.61 9.62 16.3 15.2 27.44 15.2h443c11.14 0 21.83-5.58 27.44-15.2C561.75 422.26 576 372.8 576 320c0-159.06-128.94-288-288-288zm0 64c14.71 0 26.58 10.13 30.32 23.65-1.11 2.26-2.64 4.23-3.45 6.67l-9.22 27.67c-5.13 3.49-10.97 6.01-17.64 6.01-17.67 0-32-14.33-32-32S270.33 96 288 96zM96 384c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm48-160c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm246.77-72.41l-61.33 184C343.13 347.33 352 364.54 352 384c0 11.72-3.38 22.55-8.88 32H232.88c-5.5-9.45-8.88-20.28-8.88-32 0-33.94 26.5-61.43 59.9-63.59l61.34-184.01c4.17-12.56 17.73-19.45 30.36-15.17 12.57 4.19 19.35 17.79 15.17 30.36zm14.66 57.2l15.52-46.55c3.47-1.29 7.13-2.23 11.05-2.23 17.67 0 32 14.33 32 32s-14.33 32-32 32c-11.38-.01-20.89-6.28-26.57-15.22zM480 384c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32z\"/></svg>";
var TimesCircleSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm121.6 313.1c4.7 4.7 4.7 12.3 0 17L338 377.6c-4.7 4.7-12.3 4.7-17 0L256 312l-65.1 65.6c-4.7 4.7-12.3 4.7-17 0L134.4 338c-4.7-4.7-4.7-12.3 0-17l65.6-65-65.6-65.1c-4.7-4.7-4.7-12.3 0-17l39.6-39.6c4.7-4.7 12.3-4.7 17 0l65 65.7 65.1-65.6c4.7-4.7 12.3-4.7 17 0l39.6 39.6c4.7 4.7 4.7 12.3 0 17L312 256l65.6 65.1z\"/></svg>";
var TimesSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z\"/></svg>";
var ToggleOffSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 576 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M384 64H192C85.961 64 0 149.961 0 256s85.961 192 192 192h192c106.039 0 192-85.961 192-192S490.039 64 384 64zM64 256c0-70.741 57.249-128 128-128 70.741 0 128 57.249 128 128 0 70.741-57.249 128-128 128-70.741 0-128-57.249-128-128zm320 128h-48.905c65.217-72.858 65.236-183.12 0-256H384c70.741 0 128 57.249 128 128 0 70.74-57.249 128-128 128z\"/></svg>";
var ToggleOnSVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 576 512\"><!-- Font Awesome Free 5.15.4 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) --><path fill=\"currentColor\" d=\"M384 64H192C86 64 0 150 0 256s86 192 192 192h192c106 0 192-86 192-192S490 64 384 64zm0 320c-70.8 0-128-57.3-128-128 0-70.8 57.3-128 128-128 70.8 0 128 57.3 128 128 0 70.8-57.3 128-128 128z\"/></svg>";
function createIcon(svg) {
	return function Icon(className = "") {
		return `<span class="bts-icon ${className}">${svg}</span>`;
	};
}
var LogIcon = createIcon(LogSVG);
var AngleRightIcon = createIcon(AngleRightSVG);
var CheckCircleIcon = createIcon(CheckCircleSVG);
var RemovePauseIcon = createIcon(RemovePauseSVG);
var ForkIcon = createIcon(ForkSVG);
var ExclamationTriangleIcon = createIcon(ExclamationTriangleSVG);
var InfoIcon = createIcon(InfoSVG);
var PauseIcon = createIcon(PauseSVG);
var PlayIcon = createIcon(PlaySVG);
var ResetIcon = createIcon(ResetSVG);
var TachometerIcon = createIcon(TachometerSVG);
var TimesCircleIcon = createIcon(TimesCircleSVG);
var TimesIcon = createIcon(TimesSVG);
var ToggleOffIcon = createIcon(ToggleOffSVG);
var ToggleOnIcon = createIcon(ToggleOnSVG);
// ../../node_modules/bpmn-js-token-simulation/lib/features/context-pads/handler/ExclusiveGatewayHandler.js
function ExclusiveGatewayHandler(exclusiveGatewaySettings, translate) {
	this._exclusiveGatewaySettings = exclusiveGatewaySettings;
	this._translate = translate;
}
ExclusiveGatewayHandler.prototype.createContextPads = function(element) {
	if (element.outgoing.filter(function(outgoing) {
		return is$1(outgoing, "bpmn:SequenceFlow");
	}).length < 2) return;
	const html = `
    <button class="bts-context-pad">
      ${ForkIcon()}
    </button>
  `;
	const title = this._translate("Set Sequence Flow");
	const action = () => {
		this._exclusiveGatewaySettings.setSequenceFlow(element);
	};
	return [{
		action,
		element,
		html,
		title
	}];
};
ExclusiveGatewayHandler.$inject = ["exclusiveGatewaySettings", "translate"];
// ../../node_modules/bpmn-js-token-simulation/lib/features/context-pads/handler/InclusiveGatewayHandler.js
function InclusiveGatewayHandler(inclusiveGatewaySettings, translate) {
	this._inclusiveGatewaySettings = inclusiveGatewaySettings;
	this._translate = translate;
}
InclusiveGatewayHandler.prototype.createContextPads = function(element) {
	const outgoingFlows = element.outgoing.filter(isSequenceFlow$1);
	if (outgoingFlows.length < 2) return;
	const nonDefaultFlows = outgoingFlows.filter((outgoing) => {
		const flowBo = getBusinessObject(outgoing);
		return getBusinessObject(element).default !== flowBo;
	});
	const html = `
    <button class="bts-context-pad">
      ${ForkIcon()}
    </button>
  `;
	const title = this._translate("Set Sequence Flow");
	return nonDefaultFlows.map((sequenceFlow) => {
		const action = () => {
			this._inclusiveGatewaySettings.toggleSequenceFlow(element, sequenceFlow);
		};
		return {
			action,
			element: sequenceFlow,
			html,
			title
		};
	});
};
InclusiveGatewayHandler.$inject = ["inclusiveGatewaySettings", "translate"];
// ../../node_modules/bpmn-js-token-simulation/lib/features/context-pads/handler/PauseHandler.js
function PauseHandler(simulator, translate) {
	this._simulator = simulator;
	this._translate = translate;
}
PauseHandler.prototype.createContextPads = function(element) {
	if (is$1(element, "bpmn:ReceiveTask") || is$1(element, "bpmn:SubProcess") && getBusinessObject(element).triggeredByEvent) return [];
	return [this.createPauseContextPad(element)];
};
PauseHandler.prototype.createPauseContextPad = function(element) {
	const contexts = () => this._findSubscriptions({ element });
	const wait = this._isPaused(element);
	const title = this._translate(wait ? "Remove pause point" : "Add pause point");
	const html = `
    <button class="bts-context-pad ${wait ? "" : "show-hover"}">
      ${(wait ? RemovePauseIcon : PauseIcon)("show-hover")}
      ${PauseIcon("hide-hover")}
    </button>
  `;
	const action = () => {
		this._togglePaused(element);
	};
	return {
		action,
		element,
		hideContexts: contexts,
		html,
		title
	};
};
PauseHandler.prototype._isPaused = function(element) {
	const { wait } = this._simulator.getConfig(element);
	return wait;
};
PauseHandler.prototype._togglePaused = function(element) {
	const wait = !this._isPaused(element);
	this._simulator.waitAtElement(element, wait);
};
PauseHandler.prototype._findSubscriptions = function(options) {
	return this._simulator.findSubscriptions(options);
};
PauseHandler.$inject = ["simulator", "translate"];
// ../../node_modules/bpmn-js-token-simulation/lib/features/context-pads/handler/TriggerHandler.js
function TriggerHandler(simulator, translate) {
	this._simulator = simulator;
	this._translate = translate;
}
TriggerHandler.$inject = ["simulator", "translate"];
TriggerHandler.prototype.createContextPads = function(element) {
	return [this.createTriggerContextPad(element)];
};
TriggerHandler.prototype.createTriggerContextPad = function(element) {
	const contexts = () => {
		return this._findSubscriptions({ element }).slice().sort((a, b) => {
			return a.event.type === "none" ? 1 : -1;
		});
	};
	const html = `
    <button class="bts-context-pad">
      ${PlayIcon()}
    </button>
  `;
	const title = this._translate("Trigger Event");
	const action = (subscriptions) => {
		const { event, scope } = subscriptions[0];
		return this._simulator.trigger({
			event,
			scope
		});
	};
	return {
		action,
		element,
		html,
		title,
		contexts
	};
};
TriggerHandler.prototype._findSubscriptions = function(options) {
	return this._simulator.findSubscriptions(options);
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/context-pads/ContextPads.js
var LOW_PRIORITY$1 = 500;
var OFFSET_TOP$1 = -15;
var OFFSET_LEFT$1 = -15;
function ContextPads(eventBus, elementRegistry, overlays, injector, canvas, scopeFilter) {
	this._elementRegistry = elementRegistry;
	this._overlays = overlays;
	this._injector = injector;
	this._canvas = canvas;
	this._scopeFilter = scopeFilter;
	this._active = false;
	this._overlayCache = new Map();
	this._handlerIdx = 0;
	this._handlers = [];
	this.registerHandler("bpmn:ExclusiveGateway", ExclusiveGatewayHandler);
	this.registerHandler("bpmn:InclusiveGateway", InclusiveGatewayHandler);
	this.registerHandler("bpmn:Activity", PauseHandler);
	this.registerHandler("bpmn:Event", TriggerHandler);
	this.registerHandler("bpmn:Gateway", TriggerHandler);
	this.registerHandler("bpmn:Activity", TriggerHandler);
	eventBus.on(TOGGLE_MODE_EVENT, LOW_PRIORITY$1, (context) => {
		this._active = context.active;
		if (this._active) this.openContextPads();
		else this.closeContextPads();
	});
	eventBus.on(RESET_SIMULATION_EVENT, LOW_PRIORITY$1, () => {
		this.closeContextPads();
		this.openContextPads();
	});
	eventBus.on("root.set", LOW_PRIORITY$1, () => {
		if (this._active) this.openContextPads();
		else this.closeContextPads();
	});
	eventBus.on(SCOPE_FILTER_CHANGED_EVENT, (event) => {
		const showElements = all(".djs-overlay-bts-context-menu [data-scope-ids]", overlays._overlayRoot);
		for (const element of showElements) {
			const shown = element.dataset.scopeIds.split(",").some((id) => scopeFilter.isShown(id));
			classes(element).toggle("hidden", !shown);
		}
		const hideElements = all(".djs-overlay-bts-context-menu [data-hide-scope-ids]", overlays._overlayRoot);
		for (const element of hideElements) {
			const shown = element.dataset.hideScopeIds.split(",").some((id) => scopeFilter.isShown(id));
			classes(element).toggle("hidden", shown);
		}
	});
	eventBus.on(ELEMENT_CHANGED_EVENT, LOW_PRIORITY$1, (event) => {
		const { element } = event;
		this.updateElementContextPads(element);
	});
}
ContextPads.prototype.registerHandler = function(type, handlerCls) {
	const handler = this._injector.instantiate(handlerCls);
	handler.hash = String(this._handlerIdx++);
	this._handlers.push({
		handler,
		type
	});
};
ContextPads.prototype.getHandlers = function(element) {
	return this._handlers.filter(({ type }) => is$1(element, type)).map(({ handler }) => handler);
};
ContextPads.prototype.openContextPads = function(parent) {
	if (!parent) parent = this._canvas.getRootElement();
	this._elementRegistry.forEach((element) => {
		if (isAncestor(parent, element) && !isPlane(element)) this.updateElementContextPads(element);
	});
};
ContextPads.prototype._getOverlays = function(hash) {
	return this._overlayCache.get(hash) || [];
};
ContextPads.prototype._addOverlay = function(element, options) {
	const { handlerHash } = options;
	if (!handlerHash) throw new Error("<handlerHash> required");
	const overlayId = this._overlays.add(element, "bts-context-menu", {
		...options,
		position: {
			top: OFFSET_TOP$1,
			left: OFFSET_LEFT$1
		},
		show: { minZoom: .5 }
	});
	const overlay = this._overlays.get(overlayId);
	const overlayCache = this._overlayCache;
	if (!overlayCache.has(handlerHash)) overlayCache.set(handlerHash, []);
	overlayCache.get(handlerHash).push(overlay);
};
ContextPads.prototype._removeOverlay = function(overlay) {
	const { id, handlerHash } = overlay;
	this._overlays.remove(id);
	const overlays = this._overlayCache.get(handlerHash) || [];
	const idx = overlays.indexOf(overlay);
	if (idx !== -1) overlays.splice(idx, 1);
};
ContextPads.prototype.updateElementContextPads = function(element) {
	for (const handler of this.getHandlers(element)) this._updateElementContextPads(element, handler);
};
ContextPads.prototype._updateElementContextPads = function(element, handler) {
	const canvas = this._canvas;
	const contextPads = (handler.createContextPads(element) || []).filter((p) => p);
	const handlerHash = `${element.id}------${handler.hash}`;
	const existingOverlays = this._getOverlays(handlerHash);
	const updatedOverlays = [];
	for (const contextPad of contextPads) {
		const { element, contexts: _contexts, hideContexts: _hideContexts, action: _action, html: _html, title } = contextPad;
		const hash = `${contextPad.element.id}-------${_html}`;
		let existingOverlay = existingOverlays.find((o) => o.hash === hash);
		const html = existingOverlay && existingOverlay.html || domify(_html);
		if (title) html.setAttribute("title", title);
		if (_contexts) {
			const contexts = _contexts();
			html.dataset.scopeIds = contexts.map((c) => c.scope.id).join(",");
			const shownScopes = contexts.filter((c) => this._scopeFilter.isShown(c.scope));
			classes(html).toggle("hidden", shownScopes.length === 0);
		}
		if (_hideContexts) {
			const contexts = _hideContexts();
			html.dataset.hideScopeIds = contexts.map((c) => c.scope.id).join(",");
			const shownScopes = contexts.filter((c) => this._scopeFilter.isShown(c.scope));
			classes(html).toggle("hidden", shownScopes.length > 0);
		}
		if (existingOverlay) {
			updatedOverlays.push(existingOverlay);
			continue;
		}
		if (_action) {
			const triggerAction = () => {
				const contexts = _contexts ? _contexts().filter((c) => this._scopeFilter.isShown(c.scope)) : null;
				_action(contexts);
			};
			event.bind(html, "click", (event) => {
				event.preventDefault();
				triggerAction();
				if ("focus" in canvas) canvas.focus();
			});
			event.bind(html, "keydown", (event) => {
				if (!isKeyboardTrigger(event)) return;
				event.preventDefault();
				triggerAction();
			});
		}
		this._addOverlay(element, {
			hash,
			handlerHash,
			html
		});
	}
	for (const existingOverlay of existingOverlays) if (!updatedOverlays.includes(existingOverlay)) this._removeOverlay(existingOverlay);
};
ContextPads.prototype.closeContextPads = function() {
	for (const overlays of this._overlayCache.values()) for (const overlay of overlays) this._closeOverlay(overlay);
	this._overlayCache.clear();
};
ContextPads.prototype._closeOverlay = function(overlay) {
	this._overlays.remove(overlay.id);
};
ContextPads.$inject = [
	"eventBus",
	"elementRegistry",
	"overlays",
	"injector",
	"canvas",
	"scopeFilter"
];
function isAncestor(ancestor, descendant) {
	do {
		if (ancestor === descendant) return true;
		descendant = descendant.parent;
	} while (descendant);
	return false;
}
function isKeyboardTrigger(event) {
	return [
		"Enter",
		" ",
		"Spacebar"
	].includes(event.key);
}
// ../../node_modules/bpmn-js-token-simulation/lib/features/context-pads/index.js
var context_pads_default = {
	__depends__: [scope_filter_default],
	__init__: ["contextPads"],
	contextPads: ["type", ContextPads]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/simulation-state/SimulationState.js
function SimulationState(eventBus, simulator, elementNotifications, translate) {
	eventBus.on(SCOPE_DESTROYED_EVENT, (event) => {
		const { scope } = event;
		const { destroyInitiator, element: scopeElement } = scope;
		if (!scope.completed || !destroyInitiator) return;
		if (!["bpmn:Process", "bpmn:Participant"].includes(scopeElement.type)) return;
		elementNotifications.addElementNotification(destroyInitiator.element, {
			type: "success",
			icon: CheckCircleIcon(),
			text: translate("Finished"),
			scope
		});
	});
}
SimulationState.$inject = [
	"eventBus",
	"simulator",
	"elementNotifications",
	"translate"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/element-notifications/ElementNotifications.js
var OFFSET_TOP = -15;
var OFFSET_RIGHT = 15;
function ElementNotifications(overlays, eventBus) {
	this._overlays = overlays;
	eventBus.on([
		RESET_SIMULATION_EVENT,
		SCOPE_CREATE_EVENT,
		TOGGLE_MODE_EVENT
	], () => {
		this.clear();
	});
}
ElementNotifications.prototype.addElementNotification = function(element, options) {
	const position = {
		top: OFFSET_TOP,
		right: OFFSET_RIGHT
	};
	const { type, icon, text, scope = {} } = options;
	const colors = scope.colors;
	const colorMarkup = colors ? `style="color: ${colors.auxiliary}; background: ${colors.primary}"` : "";
	const html = domify(`
    <div class="bts-element-notification ${type || ""}" ${colorMarkup}>
      ${icon || ""}
      <span class="bts-text"></span>
    </div>
  `);
	query(".bts-text", html).textContent = text;
	this._overlays.add(element, "bts-element-notification", {
		position,
		html,
		show: { minZoom: .5 }
	});
};
ElementNotifications.prototype.clear = function() {
	this._overlays.remove({ type: "bts-element-notification" });
};
ElementNotifications.prototype.removeElementNotification = function(element) {
	this._overlays.remove({ element });
};
ElementNotifications.$inject = ["overlays", "eventBus"];
// ../../node_modules/bpmn-js-token-simulation/lib/features/element-notifications/index.js
var element_notifications_default = { elementNotifications: ["type", ElementNotifications] };
// ../../node_modules/bpmn-js-token-simulation/lib/features/notifications/Notifications.js
var NOTIFICATION_TIME_TO_LIVE = 2e3;
var INFO_ICON = InfoIcon();
function Notifications(eventBus, canvas, scopeFilter) {
	this._eventBus = eventBus;
	this._canvas = canvas;
	this._scopeFilter = scopeFilter;
	this._init();
	eventBus.on([TOGGLE_MODE_EVENT, RESET_SIMULATION_EVENT], (event) => {
		this.clear();
	});
}
Notifications.prototype._init = function() {
	this.container = domify("<div class=\"bts-notifications\"></div>");
	this._canvas.getContainer().appendChild(this.container);
};
Notifications.prototype.showNotification = function(options) {
	const { text, type = "info", icon = INFO_ICON, scope, ttl = NOTIFICATION_TIME_TO_LIVE } = options;
	if (scope && !this._scopeFilter.isShown(scope)) return;
	const iconMarkup = icon.startsWith("<") ? icon : `<i class="${icon}"></i>`;
	const colors = scope && scope.colors;
	const colorMarkup = colors ? `style="color: ${colors.auxiliary}; background: ${colors.primary}"` : "";
	const notification = domify(`
    <div class="bts-notification ${type}">
      <span class="bts-icon">${iconMarkup}</span>
      <span class="bts-text"></span>
      ${scope ? `<span class="bts-scope" ${colorMarkup}>${scope.id}</span>` : ""}
    </div>
  `);
	const textElement = query(".bts-text", notification);
	textElement.textContent = text;
	textElement.setAttribute("title", text);
	this.container.appendChild(notification);
	while (this.container.children.length > 5) this.container.children[0].remove();
	setTimeout(function() {
		notification.remove();
	}, ttl);
};
Notifications.prototype.clear = function() {
	while (this.container.children.length) this.container.children[0].remove();
};
Notifications.$inject = [
	"eventBus",
	"canvas",
	"scopeFilter"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/notifications/index.js
var notifications_default = {
	__depends__: [scope_filter_default],
	notifications: ["type", Notifications]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/simulation-state/index.js
var simulation_state_default = {
	__depends__: [element_notifications_default, notifications_default],
	__init__: ["simulationState"],
	simulationState: ["type", SimulationState]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/show-scopes/ShowScopes.js
var FILL_COLOR$1 = "--token-simulation-highlighted-scope-fill-color";
var STROKE_COLOR$1 = "--token-simulation-highlighted-scope-stroke-color";
var ID$2 = "show-scopes";
var VERY_HIGH_PRIORITY$1 = 3e3;
function ShowScopes(eventBus, canvas, scopeFilter, elementColors, simulationStyles, translate) {
	this._eventBus = eventBus;
	this._canvas = canvas;
	this._scopeFilter = scopeFilter;
	this._elementColors = elementColors;
	this._simulationStyles = simulationStyles;
	this._translate = translate;
	this._highlight = null;
	this._init();
	eventBus.on(TOGGLE_MODE_EVENT, (event) => {
		if (event.active) classes(this._container).remove("hidden");
		else {
			classes(this._container).add("hidden");
			clear$1(this._container);
			this.unhighlightScope();
		}
	});
	eventBus.on(SCOPE_FILTER_CHANGED_EVENT, (event) => {
		const allElements = this.getScopeElements();
		for (const element of allElements) {
			const scopeId = element.dataset.scopeId;
			classes(element).toggle("inactive", !this._scopeFilter.isShown(scopeId));
			classes(element).toggle("focussed", this._scopeFilter.isFocused(scopeId));
			element.setAttribute("aria-pressed", String(this._scopeFilter.isFocused(scopeId)));
		}
	});
	eventBus.on(SCOPE_CREATE_EVENT, (event) => {
		this.addScope(event.scope);
	});
	eventBus.on(SCOPE_DESTROYED_EVENT, (event) => {
		this.removeScope(event.scope);
	});
	eventBus.on(SCOPE_CHANGED_EVENT, (event) => {
		this.updateScope(event.scope);
	});
	eventBus.on(RESET_SIMULATION_EVENT, () => {
		this.removeAllInstances();
	});
}
ShowScopes.prototype._init = function() {
	this._container = domify("<div class=\"bts-scopes hidden\"></div>");
	this._canvas.getContainer().appendChild(this._container);
};
ShowScopes.prototype.addScope = function(scope) {
	const processElements = [
		"bpmn:Process",
		"bpmn:SubProcess",
		"bpmn:Participant"
	];
	const { element: scopeElement } = scope;
	if (!isAny$1(scopeElement, processElements)) return;
	const colors = scope.colors;
	const colorMarkup = colors ? `style="color: ${colors.auxiliary}; background: ${colors.primary}; --scope-color: ${colors.primary}"` : "";
	const title = this._translate("Focus process instance {scopeId}", { scopeId: scope.id });
	const html = domify(`
    <button data-scope-id="${scope.id}" class="bts-scope"
         aria-pressed="false"
         ${colorMarkup}>
      ${scope.getTokens()}
    </button>
  `);
	html.setAttribute("title", title);
	event.bind(html, "click", () => {
		this._scopeFilter.toggle(scope);
	});
	event.bind(html, "mouseenter", () => {
		this.highlightScope(scopeElement);
	});
	event.bind(html, "mouseleave", () => {
		this.unhighlightScope();
	});
	if (!this._scopeFilter.isShown(scope)) classes(html).add("inactive");
	classes(html).toggle("focussed", this._scopeFilter.isFocused(scope));
	html.setAttribute("aria-pressed", String(this._scopeFilter.isFocused(scope)));
	this._container.appendChild(html);
};
ShowScopes.prototype.getScopeElements = function() {
	return all("[data-scope-id]", this._container);
};
ShowScopes.prototype.getScopeElement = function(scope) {
	return query(`[data-scope-id="${scope.id}"]`, this._container);
};
ShowScopes.prototype.updateScope = function(scope) {
	const element = this.getScopeElement(scope);
	if (element) element.textContent = scope.getTokens();
};
ShowScopes.prototype.removeScope = function(scope) {
	const element = this.getScopeElement(scope);
	if (element) element.remove();
};
ShowScopes.prototype.removeAllInstances = function() {
	this._container.innerHTML = "";
};
ShowScopes.prototype.highlightScope = function(element) {
	this.unhighlightScope();
	this._highlight = element;
	this._elementColors.add(element, ID$2, this._getHighlightColors(), VERY_HIGH_PRIORITY$1);
	if (!element.parent) classes(this._canvas.getContainer()).add("highlight");
};
ShowScopes.prototype.unhighlightScope = function() {
	if (!this._highlight) return;
	const element = this._highlight;
	this._elementColors.remove(element, ID$2);
	if (!element.parent) classes(this._canvas.getContainer()).remove("highlight");
	this._highlight = null;
};
ShowScopes.prototype._getHighlightColors = function() {
	return {
		fill: this._simulationStyles.get(FILL_COLOR$1),
		stroke: this._simulationStyles.get(STROKE_COLOR$1)
	};
};
ShowScopes.$inject = [
	"eventBus",
	"canvas",
	"scopeFilter",
	"elementColors",
	"simulationStyles",
	"translate"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/show-scopes/index.js
var show_scopes_default = {
	__depends__: [scope_filter_default, simulation_styles_default],
	__init__: ["showScopes"],
	showScopes: ["type", ShowScopes]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/log/Log.js
var ICON_INFO = InfoIcon();
function getElementName(element) {
	return element && element.businessObject.name;
}
function getIconForIntermediateEvent(element, throwOrCatch) {
	const eventTypeString = getEventTypeString(element);
	if (eventTypeString === "none") return "bpmn-icon-intermediate-event-none";
	return `bpmn-icon-intermediate-event-${throwOrCatch}-${eventTypeString}`;
}
function getEventTypeString(element) {
	const bo = getBusinessObject(element);
	if (bo.get("eventDefinitions").length === 0) return "none";
	const eventDefinition = bo.eventDefinitions[0];
	if (is$1(eventDefinition, "bpmn:MessageEventDefinition")) return "message";
	if (is$1(eventDefinition, "bpmn:TimerEventDefinition")) return "timer";
	if (is$1(eventDefinition, "bpmn:SignalEventDefinition")) return "signal";
	if (is$1(eventDefinition, "bpmn:ErrorEventDefinition")) return "error";
	if (is$1(eventDefinition, "bpmn:EscalationEventDefinition")) return "escalation";
	if (is$1(eventDefinition, "bpmn:CompensateEventDefinition")) return "compensation";
	if (is$1(eventDefinition, "bpmn:ConditionalEventDefinition")) return "condition";
	if (is$1(eventDefinition, "bpmn:LinkEventDefinition")) return "link";
	if (is$1(eventDefinition, "bpmn:CancelEventDefinition")) return "cancel";
	if (is$1(eventDefinition, "bpmn:TerminateEventDefinition")) return "terminate";
	return "none";
}
function Log(eventBus, notifications, tokenSimulationPalette, canvas, scopeFilter, translate) {
	this._notifications = notifications;
	this._tokenSimulationPalette = tokenSimulationPalette;
	this._canvas = canvas;
	this._scopeFilter = scopeFilter;
	this._translate = translate;
	this._init();
	eventBus.on(SCOPE_FILTER_CHANGED_EVENT, (event) => {
		const allElements = all(".bts-entry[data-scope-id]", this._container);
		for (const element of allElements) {
			const scopeId = element.dataset.scopeId;
			classes(element).toggle("inactive", !this._scopeFilter.isShown(scopeId));
		}
	});
	eventBus.on(SCOPE_DESTROYED_EVENT, (event) => {
		const { scope } = event;
		const { element: scopeElement } = scope;
		const completed = scope.completed;
		if (!isAny$1(scopeElement, [
			"bpmn:Process",
			"bpmn:Participant",
			"bpmn:SubProcess"
		])) return;
		const isSubProcess = is$1(scopeElement, "bpmn:SubProcess");
		const scopeName = isSubProcess && getElementName(scopeElement);
		let text;
		if (scopeName) text = this._translate(completed ? "{name} finished" : "{name} canceled", { name: scopeName });
		else if (isSubProcess) text = this._translate(completed ? "SubProcess finished" : "SubProcess canceled");
		else text = this._translate(completed ? "Process finished" : "Process canceled");
		this.log({
			text,
			icon: completed ? CheckCircleIcon() : TimesCircleIcon(),
			scope
		});
	});
	eventBus.on(SCOPE_CREATE_EVENT, (event) => {
		const { scope } = event;
		const { element: scopeElement } = scope;
		if (!isAny$1(scopeElement, [
			"bpmn:Process",
			"bpmn:Participant",
			"bpmn:SubProcess"
		])) return;
		const isSubProcess = is$1(scopeElement, "bpmn:SubProcess");
		const scopeName = isSubProcess && getElementName(scopeElement);
		const text = scopeName ? this._translate("{name} started", { name: scopeName }) : this._translate(isSubProcess ? "SubProcess started" : "Process started");
		this.log({
			text,
			icon: CheckCircleIcon(),
			scope
		});
	});
	eventBus.on(TRACE_EVENT, (event) => {
		const { action, scope: elementScope, element } = event;
		if (action !== "exit") return;
		const scope = elementScope.parent;
		const elementName = getElementName(element);
		const translate = this._translate;
		if (is$1(element, "bpmn:ServiceTask")) return this.log({
			text: elementName || translate("Service Task"),
			icon: "bpmn-icon-service",
			scope
		});
		if (is$1(element, "bpmn:UserTask")) return this.log({
			text: elementName || translate("User Task"),
			icon: "bpmn-icon-user",
			scope
		});
		if (is$1(element, "bpmn:CallActivity")) return this.log({
			text: elementName || translate("Call Activity"),
			icon: "bpmn-icon-call-activity",
			scope
		});
		if (is$1(element, "bpmn:ScriptTask")) return this.log({
			text: elementName || translate("Script Task"),
			icon: "bpmn-icon-script",
			scope
		});
		if (is$1(element, "bpmn:BusinessRuleTask")) return this.log({
			text: elementName || translate("Business Rule Task"),
			icon: "bpmn-icon-business-rule",
			scope
		});
		if (is$1(element, "bpmn:ManualTask")) return this.log({
			text: elementName || translate("Manual Task"),
			icon: "bpmn-icon-manual-task",
			scope
		});
		if (is$1(element, "bpmn:ReceiveTask")) return this.log({
			text: elementName || translate("Receive Task"),
			icon: "bpmn-icon-receive",
			scope
		});
		if (is$1(element, "bpmn:SendTask")) return this.log({
			text: elementName || translate("Send Task"),
			icon: "bpmn-icon-send",
			scope
		});
		if (is$1(element, "bpmn:Task")) return this.log({
			text: elementName || translate("Task"),
			icon: "bpmn-icon-task",
			scope
		});
		if (is$1(element, "bpmn:ExclusiveGateway")) return this.log({
			text: elementName || translate("Exclusive Gateway"),
			icon: "bpmn-icon-gateway-xor",
			scope
		});
		if (is$1(element, "bpmn:ParallelGateway")) return this.log({
			text: elementName || translate("Parallel Gateway"),
			icon: "bpmn-icon-gateway-parallel",
			scope
		});
		if (is$1(element, "bpmn:InclusiveGateway")) return this.log({
			text: elementName || translate("Inclusive Gateway"),
			icon: "bpmn-icon-gateway-or",
			scope
		});
		if (is$1(element, "bpmn:StartEvent")) return this.log({
			text: elementName || translate("Start Event"),
			icon: `bpmn-icon-start-event-${getEventTypeString(element)}`,
			scope
		});
		if (is$1(element, "bpmn:IntermediateCatchEvent")) return this.log({
			text: elementName || translate("Intermediate Event"),
			icon: getIconForIntermediateEvent(element, "catch"),
			scope
		});
		if (is$1(element, "bpmn:IntermediateThrowEvent")) return this.log({
			text: elementName || translate("Intermediate Event"),
			icon: getIconForIntermediateEvent(element, "throw"),
			scope
		});
		if (is$1(element, "bpmn:BoundaryEvent")) return this.log({
			text: elementName || translate("Boundary Event"),
			icon: getIconForIntermediateEvent(element, "catch"),
			scope
		});
		if (is$1(element, "bpmn:EndEvent")) return this.log({
			text: elementName || translate("End Event"),
			icon: `bpmn-icon-end-event-${getEventTypeString(element)}`,
			scope
		});
	});
	eventBus.on([TOGGLE_MODE_EVENT, RESET_SIMULATION_EVENT], (event) => {
		this.clear();
		this.toggle(false);
	});
}
Log.prototype._init = function() {
	this._container = domify(`
    <div class="bts-log hidden djs-scrollable">
      <div class="bts-header">
        ${LogIcon("bts-log-icon")}
        <span class="bts-log-title"></span>
        <button class="bts-close">
          ${TimesIcon()}
        </button>
      </div>
      <div class="bts-content">
        <p class="bts-entry placeholder"></p>
      </div>
    </div>
  `);
	query(".bts-log-title", this._container).textContent = this._translate("Simulation Log");
	query(".bts-close", this._container).setAttribute("aria-label", this._translate("Close"));
	query(".bts-entry.placeholder", this._container).textContent = this._translate("No Entries");
	this._placeholder = query(".bts-entry.placeholder", this._container);
	this._content = query(".bts-content", this._container);
	event.bind(this._content, "mousedown", (event) => {
		event.stopPropagation();
	});
	this._close = query(".bts-close", this._container);
	event.bind(this._close, "click", () => {
		this.toggle(false);
	});
	this._icon = query(".bts-log-icon", this._container);
	event.bind(this._icon, "click", () => {
		this.toggle();
	});
	this._canvas.getContainer().appendChild(this._container);
	this.paletteEntry = domify(`
    <button class="bts-entry">
      ${LogIcon()}
    </button>
  `);
	this.paletteEntry.setAttribute("title", this._translate("Toggle Simulation Log"));
	event.bind(this.paletteEntry, "click", () => {
		this.toggle();
	});
	this._tokenSimulationPalette.addEntry(this.paletteEntry, 3);
};
Log.prototype.isShown = function() {
	const container = this._container;
	return !classes(container).has("hidden");
};
Log.prototype.toggle = function(shown = !this.isShown()) {
	const container = this._container;
	if (shown) classes(container).remove("hidden");
	else classes(container).add("hidden");
};
Log.prototype.log = function(options) {
	const { text, type = "info", icon = ICON_INFO, scope } = options;
	const content = this._content;
	classes(this._placeholder).add("hidden");
	if (!this.isShown()) this._notifications.showNotification(options);
	const iconMarkup = icon.startsWith("<") ? icon : `<i class="${icon}"></i>`;
	const colors = scope && scope.colors;
	const colorMarkup = colors ? `style="background: ${colors.primary}; color: ${colors.auxiliary}"` : "";
	const logEntry = domify(`
    <p class="bts-entry ${type} ${scope && this._scopeFilter.isShown(scope) ? "" : "inactive"}" ${scope ? `data-scope-id="${scope.id}"` : ""}>
      <span class="bts-icon">${iconMarkup}</span>
      <span class="bts-text"></span>
      ${scope ? `<span class="bts-scope" data-scope-id="${scope.id}" ${colorMarkup}>${scope.id}</span>` : ""}
    </p>
  `);
	const textElement = query(".bts-text", logEntry);
	textElement.textContent = text;
	textElement.setAttribute("title", text);
	delegate.bind(logEntry, ".bts-scope[data-scope-id]", "click", (event) => {
		this._scopeFilter.toggle(scope);
	});
	const shouldScroll = Math.abs(content.clientHeight + content.scrollTop - content.scrollHeight) < 2;
	content.appendChild(logEntry);
	if (shouldScroll) content.scrollTop = content.scrollHeight;
};
Log.prototype.clear = function() {
	while (this._content.firstChild) this._content.removeChild(this._content.firstChild);
	this._placeholder = domify("<p class=\"bts-entry placeholder\"></p>");
	this._placeholder.textContent = this._translate("No Entries");
	this._content.appendChild(this._placeholder);
};
Log.$inject = [
	"eventBus",
	"notifications",
	"tokenSimulationPalette",
	"canvas",
	"scopeFilter",
	"translate"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/log/index.js
var log_default = {
	__depends__: [notifications_default, scope_filter_default],
	__init__: ["log"],
	log: ["type", Log]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/element-support/ElementSupport.js
var UNSUPPORTED_ELEMENTS = ["bpmn:ComplexGateway"];
function isLabel$1(element) {
	return element.labelTarget;
}
function ElementSupport(eventBus, elementRegistry, canvas, notifications, elementNotifications, translate) {
	this._eventBus = eventBus;
	this._elementRegistry = elementRegistry;
	this._elementNotifications = elementNotifications;
	this._notifications = notifications;
	this._translate = translate;
	this._canvasParent = canvas.getContainer().parentNode;
	eventBus.on(TOGGLE_MODE_EVENT, (event) => {
		if (event.active) this.enable();
		else this.clear();
	});
}
ElementSupport.prototype.getUnsupportedElements = function() {
	return this._unsupportedElements;
};
ElementSupport.prototype.enable = function() {
	const unsupportedElements = [];
	this._elementRegistry.forEach((element) => {
		if (isLabel$1(element)) return;
		if (!isAny$1(element, UNSUPPORTED_ELEMENTS)) return;
		this.showWarning(element);
		unsupportedElements.push(element);
	});
	if (unsupportedElements.length) this._notifications.showNotification({
		text: this._translate("Found unsupported elements"),
		icon: ExclamationTriangleIcon(),
		type: "warning",
		ttl: 5e3
	});
	this._unsupportedElements = unsupportedElements;
};
ElementSupport.prototype.clear = function() {
	classes(this._canvasParent).remove("warning");
};
ElementSupport.prototype.showWarning = function(element) {
	this._elementNotifications.addElementNotification(element, {
		type: "warning",
		icon: ExclamationTriangleIcon(),
		text: this._translate("Not supported")
	});
};
ElementSupport.$inject = [
	"eventBus",
	"elementRegistry",
	"canvas",
	"notifications",
	"elementNotifications",
	"translate"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/element-support/index.js
var element_support_default = {
	__depends__: [element_notifications_default, notifications_default],
	__init__: ["elementSupport"],
	elementSupport: ["type", ElementSupport]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/pause-simulation/PauseSimulation.js
var PLAY_MARKUP = PlayIcon();
var PAUSE_MARKUP = PauseIcon();
var HIGH_PRIORITY$1 = 1500;
function PauseSimulation(eventBus, tokenSimulationPalette, notifications, canvas, translate) {
	this._eventBus = eventBus;
	this._tokenSimulationPalette = tokenSimulationPalette;
	this._notifications = notifications;
	this._translate = translate;
	this.canvasParent = canvas.getContainer().parentNode;
	this.isActive = false;
	this.isPaused = true;
	this._init();
	eventBus.on(SCOPE_CREATE_EVENT, HIGH_PRIORITY$1, (event) => {
		this.activate();
		this.unpause();
	});
	eventBus.on([RESET_SIMULATION_EVENT, TOGGLE_MODE_EVENT], () => {
		this.deactivate();
		this.pause();
	});
	eventBus.on(TRACE_EVENT, HIGH_PRIORITY$1, (event) => {
		this.unpause();
	});
}
PauseSimulation.prototype._init = function() {
	this.paletteEntry = domify(`
    <button class="bts-entry disabled" disabled>
      ${PLAY_MARKUP}
    </button>
  `);
	this.paletteEntry.setAttribute("title", this._translate("Play/Pause Simulation"));
	event.bind(this.paletteEntry, "click", this.toggle.bind(this));
	this._tokenSimulationPalette.addEntry(this.paletteEntry, 1);
};
PauseSimulation.prototype.toggle = function() {
	if (this.isPaused) this.unpause();
	else this.pause();
};
PauseSimulation.prototype.pause = function() {
	if (!this.isActive) return;
	classes(this.paletteEntry).remove("active");
	classes(this.canvasParent).add("paused");
	this.paletteEntry.innerHTML = PLAY_MARKUP;
	this._eventBus.fire(PAUSE_SIMULATION_EVENT);
	this._notifications.showNotification({ text: this._translate("Pause Simulation") });
	this.isPaused = true;
};
PauseSimulation.prototype.unpause = function() {
	if (!this.isActive || !this.isPaused) return;
	classes(this.paletteEntry).add("active");
	classes(this.canvasParent).remove("paused");
	this.paletteEntry.innerHTML = PAUSE_MARKUP;
	this._eventBus.fire(PLAY_SIMULATION_EVENT);
	this._notifications.showNotification({ text: this._translate("Play Simulation") });
	this.isPaused = false;
};
PauseSimulation.prototype.activate = function() {
	this.isActive = true;
	classes(this.paletteEntry).remove("disabled");
	this.paletteEntry.removeAttribute("disabled");
};
PauseSimulation.prototype.deactivate = function() {
	this.isActive = false;
	classes(this.paletteEntry).remove("active");
	classes(this.paletteEntry).add("disabled");
	this.paletteEntry.setAttribute("disabled", "");
};
PauseSimulation.$inject = [
	"eventBus",
	"tokenSimulationPalette",
	"notifications",
	"canvas",
	"translate"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/pause-simulation/index.js
var pause_simulation_default = {
	__depends__: [notifications_default],
	__init__: ["pauseSimulation"],
	pauseSimulation: ["type", PauseSimulation]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/reset-simulation/ResetSimulation.js
function ResetSimulation(eventBus, tokenSimulationPalette, notifications, translate) {
	this._eventBus = eventBus;
	this._tokenSimulationPalette = tokenSimulationPalette;
	this._notifications = notifications;
	this._translate = translate;
	this._init();
	eventBus.on(SCOPE_CREATE_EVENT, () => {
		classes(this._paletteEntry).remove("disabled");
		this._paletteEntry.removeAttribute("disabled");
	});
	eventBus.on(TOGGLE_MODE_EVENT, (event) => {
		if (!(this._active = event.active)) this.resetSimulation();
	});
}
ResetSimulation.prototype._init = function() {
	this._paletteEntry = domify(`
    <button class="bts-entry disabled" disabled>
      ${ResetIcon()}
    </button>
  `);
	this._paletteEntry.setAttribute("title", this._translate("Reset Simulation"));
	event.bind(this._paletteEntry, "click", () => {
		this.resetSimulation();
		this._notifications.showNotification({
			text: this._translate("Reset Simulation"),
			type: "info"
		});
	});
	this._tokenSimulationPalette.addEntry(this._paletteEntry, 2);
};
ResetSimulation.prototype.resetSimulation = function() {
	classes(this._paletteEntry).add("disabled");
	this._paletteEntry.setAttribute("disabled", "");
	this._eventBus.fire(RESET_SIMULATION_EVENT);
};
ResetSimulation.$inject = [
	"eventBus",
	"tokenSimulationPalette",
	"notifications",
	"translate"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/reset-simulation/index.js
var reset_simulation_default = {
	__depends__: [notifications_default],
	__init__: ["resetSimulation"],
	resetSimulation: ["type", ResetSimulation]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/token-count/TokenCount.js
var OFFSET_BOTTOM = 10;
var OFFSET_LEFT = -15;
var LOW_PRIORITY = 500;
var DEFAULT_PRIMARY_COLOR = "--token-simulation-primary";
var DEFAULT_AUXILIARY_COLOR = "--token-simulation-control-surface";
function TokenCount(eventBus, overlays, simulator, scopeFilter, simulationStyles) {
	this._overlays = overlays;
	this._scopeFilter = scopeFilter;
	this._simulator = simulator;
	this._simulationStyles = simulationStyles;
	this.overlayIds = {};
	eventBus.on(ELEMENT_CHANGED_EVENT, LOW_PRIORITY, (event) => {
		const { element } = event;
		this.removeTokenCounts(element);
		this.addTokenCounts(element);
	});
	eventBus.on(SCOPE_FILTER_CHANGED_EVENT, (event) => {
		const allElements = all(".bts-token-count[data-scope-id]", overlays._overlayRoot);
		for (const element of allElements) {
			const scopeId = element.dataset.scopeId;
			classes(element).toggle("inactive", !this._scopeFilter.isShown(scopeId));
		}
	});
}
TokenCount.prototype.addTokenCounts = function(element) {
	if (is$1(element, "bpmn:MessageFlow") || is$1(element, "bpmn:SequenceFlow")) return;
	const scopes = this._simulator.findScopes((scope) => {
		return !scope.destroyed && scope.children.some((c) => !c.destroyed && c.element === element);
	});
	this.addTokenCount(element, scopes);
};
TokenCount.prototype.addTokenCount = function(element, scopes) {
	if (!scopes.length) return;
	const tokenMarkup = scopes.map((scope) => {
		return this._getTokenHTML(element, scope);
	}).join("");
	const html = domify(`
    <div class="bts-token-count-parent">
      ${tokenMarkup}
    </div>
  `);
	const position = {
		bottom: OFFSET_BOTTOM,
		left: OFFSET_LEFT
	};
	const overlayId = this._overlays.add(element, "bts-token-count", {
		position,
		html,
		show: { minZoom: .5 }
	});
	this.overlayIds[element.id] = overlayId;
};
TokenCount.prototype.removeTokenCounts = function(element) {
	this.removeTokenCount(element);
};
TokenCount.prototype.removeTokenCount = function(element) {
	const overlayId = this.overlayIds[element.id];
	if (!overlayId) return;
	this._overlays.remove(overlayId);
	delete this.overlayIds[element.id];
};
TokenCount.prototype._getTokenHTML = function(element, scope) {
	const colors = scope.colors || this._getDefaultColors();
	return `
    <div data-scope-id="${scope.id}" class="bts-token-count waiting ${this._scopeFilter.isShown(scope) ? "" : "inactive"}"
         style="color: ${colors.auxiliary}; background: ${colors.primary}">
      ${scope.getTokensByElement(element)}
    </div>
  `;
};
TokenCount.prototype._getDefaultColors = function() {
	return {
		primary: this._simulationStyles.get(DEFAULT_PRIMARY_COLOR),
		auxiliary: this._simuationStyles.get(DEFAULT_AUXILIARY_COLOR)
	};
};
TokenCount.$inject = [
	"eventBus",
	"overlays",
	"simulator",
	"scopeFilter",
	"simulationStyles"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/token-count/index.js
var token_count_default = {
	__depends__: [scope_filter_default, simulation_styles_default],
	__init__: ["tokenCount"],
	tokenCount: ["type", TokenCount]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/set-animation-speed/SetAnimationSpeed.js
var SPEEDS = [
	["Slow", .5],
	["Normal", 1],
	["Fast", 2]
];
function SetAnimationSpeed(canvas, animation, eventBus, translate) {
	this._canvas = canvas;
	this._animation = animation;
	this._eventBus = eventBus;
	this._translate = translate;
	this._init(animation.getAnimationSpeed());
	eventBus.on(TOGGLE_MODE_EVENT, (event) => {
		if (!event.active) classes(this._container).add("hidden");
		else classes(this._container).remove("hidden");
	});
	eventBus.on(ANIMATION_SPEED_CHANGED_EVENT, (event) => {
		this.setActive(event.speed);
	});
}
SetAnimationSpeed.prototype.getToggleSpeed = function(element) {
	return parseFloat(element.dataset.speed);
};
SetAnimationSpeed.prototype._init = function(animationSpeed) {
	this._container = domify(`
    <div class="bts-set-animation-speed hidden">
      ${TachometerIcon()}
      <div class="bts-animation-speed-buttons">
        ${SPEEDS.map(([label, speed], idx) => `
            <button data-speed="${speed}" class="bts-animation-speed-button ${speed === animationSpeed ? "active" : ""}">
              ${Array.from({ length: idx + 1 }).map(() => AngleRightIcon()).join("")}
            </button>
          `).join("")}
      </div>
    </div>
  `);
	const buttons = all(".bts-animation-speed-button", this._container);
	const translate = this._translate;
	buttons.forEach((button, idx) => {
		const [label] = SPEEDS[idx];
		button.setAttribute("title", translate("Set animation speed = {speed}", { speed: translate(label) }));
	});
	delegate.bind(this._container, "[data-speed]", "click", (event) => {
		const toggle = event.delegateTarget;
		const speed = this.getToggleSpeed(toggle);
		this._animation.setAnimationSpeed(speed);
	});
	this._canvas.getContainer().appendChild(this._container);
};
SetAnimationSpeed.prototype.setActive = function(speed) {
	all("[data-speed]", this._container).forEach((toggle) => {
		const active = this.getToggleSpeed(toggle) === speed;
		classes(toggle)[active ? "add" : "remove"]("active");
	});
};
SetAnimationSpeed.$inject = [
	"canvas",
	"animation",
	"eventBus",
	"translate"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/set-animation-speed/index.js
var set_animation_speed_default = {
	__init__: ["setAnimationSpeed"],
	setAnimationSpeed: ["type", SetAnimationSpeed]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/exclusive-gateway-settings/ExclusiveGatewaySettings.js
var SELECTED_COLOR$1 = "--token-simulation-active-outgoing-flow-stroke-color";
var NOT_SELECTED_COLOR$1 = "--token-simulation-inactive-outgoing-flow-stroke-color";
function getNext(gateway, sequenceFlow) {
	var outgoing = gateway.outgoing.filter(isSequenceFlow);
	var index = outgoing.indexOf(sequenceFlow || gateway.sequenceFlow);
	if (outgoing[index + 1]) return outgoing[index + 1];
	else return outgoing[0];
}
function isSequenceFlow(connection) {
	return is$1(connection, "bpmn:SequenceFlow");
}
var ID$1 = "exclusive-gateway-settings";
var HIGH_PRIORITY = 2e3;
function ExclusiveGatewaySettings(eventBus, elementRegistry, elementColors, simulator, simulationStyles) {
	this._elementRegistry = elementRegistry;
	this._elementColors = elementColors;
	this._simulator = simulator;
	this._simulationStyles = simulationStyles;
	eventBus.on(TOGGLE_MODE_EVENT, (event) => {
		if (event.active) this.setSequenceFlowsDefault();
		else this.resetSequenceFlows();
	});
}
ExclusiveGatewaySettings.prototype.setSequenceFlowsDefault = function() {
	const exclusiveGateways = this._elementRegistry.filter((element) => {
		return is$1(element, "bpmn:ExclusiveGateway");
	});
	for (const gateway of exclusiveGateways) this.setSequenceFlow(gateway);
};
ExclusiveGatewaySettings.prototype.resetSequenceFlows = function() {
	this._elementRegistry.filter((element) => {
		return is$1(element, "bpmn:ExclusiveGateway");
	}).forEach((exclusiveGateway) => {
		if (exclusiveGateway.outgoing.filter(isSequenceFlow).length) this.resetSequenceFlow(exclusiveGateway);
	});
};
ExclusiveGatewaySettings.prototype.resetSequenceFlow = function(gateway) {
	this._simulator.setConfig(gateway, { activeOutgoing: void 0 });
};
ExclusiveGatewaySettings.prototype.setSequenceFlow = function(gateway) {
	const outgoing = gateway.outgoing.filter(isSequenceFlow);
	if (outgoing.length < 2) return;
	const { activeOutgoing } = this._simulator.getConfig(gateway);
	let newActiveOutgoing;
	if (activeOutgoing) newActiveOutgoing = getNext(gateway, activeOutgoing);
	else newActiveOutgoing = outgoing[0];
	this._simulator.setConfig(gateway, { activeOutgoing: newActiveOutgoing });
	gateway.outgoing.forEach((outgoing) => {
		const style = outgoing === newActiveOutgoing ? SELECTED_COLOR$1 : NOT_SELECTED_COLOR$1;
		const stroke = this._simulationStyles.get(style);
		this._elementColors.add(outgoing, ID$1, { stroke }, HIGH_PRIORITY);
	});
};
ExclusiveGatewaySettings.$inject = [
	"eventBus",
	"elementRegistry",
	"elementColors",
	"simulator",
	"simulationStyles"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/element-colors/ElementColors.js
var VERY_HIGH_PRIORITY = 5e4;
function ElementColors(elementRegistry, eventBus, graphicsFactory) {
	this._elementRegistry = elementRegistry;
	this._eventBus = eventBus;
	this._graphicsFactory = graphicsFactory;
	this._originalColors = {};
	this._customColors = {};
	eventBus.on(TOGGLE_MODE_EVENT, VERY_HIGH_PRIORITY, (event) => {
		if (event.active) this._saveOriginalColors();
		else {
			this._applyOriginalColors();
			this._originalColors = {};
			this._customColors = {};
		}
	});
	eventBus.on("saveXML.start", VERY_HIGH_PRIORITY, () => {
		this._applyOriginalColors();
		eventBus.once("saveXML.done", () => this._applyCustomColors());
	});
}
ElementColors.$inject = [
	"elementRegistry",
	"eventBus",
	"graphicsFactory"
];
ElementColors.prototype.add = function(element, id, colors, priority = 1e3) {
	let elementColors = this._customColors[element.id];
	if (!elementColors) elementColors = this._customColors[element.id] = {};
	elementColors[id] = {
		...colors,
		priority
	};
	this._applyHighestPriorityColor(element);
};
ElementColors.prototype.remove = function(element, id) {
	const elementColors = this._customColors[element.id];
	if (elementColors) {
		delete elementColors[id];
		if (!Object.keys(elementColors)) delete this._customColors[element.id];
	}
	this._applyHighestPriorityColor(element);
};
ElementColors.prototype._get = function(element) {
	const di = getDi(element);
	if (!di) return;
	if (isLabel(element)) return { stroke: di.label && di.label.get("color") };
	else if (isAny$1(di, ["bpmndi:BPMNEdge", "bpmndi:BPMNShape"])) return {
		fill: di.get("background-color"),
		stroke: di.get("border-color")
	};
};
ElementColors.prototype._set = function(element, colors = {}) {
	const { fill, stroke } = colors;
	const di = getDi(element);
	if (!di) return;
	if (isLabel(element)) di.label && di.label.set("color", stroke);
	else if (isAny$1(di, ["bpmndi:BPMNEdge", "bpmndi:BPMNShape"])) {
		di.set("background-color", fill);
		di.set("border-color", stroke);
	}
	this._forceRedraw(element);
};
ElementColors.prototype._saveOriginalColors = function() {
	this._originalColors = {};
	this._elementRegistry.forEach((element) => {
		this._originalColors[element.id] = this._get(element);
	});
};
ElementColors.prototype._applyOriginalColors = function() {
	this._elementRegistry.forEach((element) => {
		const colors = this._originalColors[element.id];
		if (colors) this._set(element, colors);
	});
};
ElementColors.prototype._applyCustomColors = function() {
	this._elementRegistry.forEach((element) => {
		const elementColors = this._customColors[element.id];
		if (elementColors) this._set(element, getColorsWithHighestPriority(elementColors));
	});
};
ElementColors.prototype._applyHighestPriorityColor = function(element) {
	const elementColors = this._customColors[element.id];
	if (!elementColors) {
		this._set(element, this._originalColors[element.id]);
		return;
	}
	this._set(element, getColorsWithHighestPriority(elementColors));
};
ElementColors.prototype._forceRedraw = function(element) {
	const gfx = this._elementRegistry.getGraphics(element);
	const type = element.waypoints ? "connection" : "shape";
	this._graphicsFactory.update(type, element, gfx);
};
function isLabel(element) {
	return "labelTarget" in element;
}
function getColorsWithHighestPriority(colors = {}) {
	const colorsWithHighestPriority = Object.values(colors).reduce((colorsWithHighestPriority, colors) => {
		const { priority = 1e3 } = colors;
		if (!colorsWithHighestPriority || priority > colorsWithHighestPriority.priority) return colors;
		return colorsWithHighestPriority;
	}, void 0);
	if (colorsWithHighestPriority) {
		const { priority, ...fillAndStroke } = colorsWithHighestPriority;
		return fillAndStroke;
	}
}
// ../../node_modules/bpmn-js-token-simulation/lib/features/element-colors/index.js
var element_colors_default = { elementColors: ["type", ElementColors] };
// ../../node_modules/bpmn-js-token-simulation/lib/features/exclusive-gateway-settings/index.js
var exclusive_gateway_settings_default = {
	__depends__: [element_colors_default, simulation_styles_default],
	exclusiveGatewaySettings: ["type", ExclusiveGatewaySettings]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/neutral-element-colors/NeutralElementColors.js
var ID = "neutral-element-colors";
var STROKE_COLOR = "--token-simulation-element-stroke-color";
var FILL_COLOR = "--token-simulation-element-fill-color";
function NeutralElementColors(eventBus, elementRegistry, elementColors, simulationStyles) {
	this._elementRegistry = elementRegistry;
	this._elementColors = elementColors;
	this._simulationStyles = simulationStyles;
	eventBus.on(TOGGLE_MODE_EVENT, (event) => {
		const { active } = event;
		if (active) this._setNeutralColors();
	});
}
NeutralElementColors.prototype._setNeutralColors = function() {
	const stroke = this._simulationStyles.get(STROKE_COLOR), fill = this._simulationStyles.get(FILL_COLOR);
	this._elementRegistry.forEach((element) => {
		this._elementColors.add(element, ID, {
			stroke,
			fill
		});
	});
};
NeutralElementColors.$inject = [
	"eventBus",
	"elementRegistry",
	"elementColors",
	"simulationStyles"
];
// ../../node_modules/bpmn-js-token-simulation/lib/features/neutral-element-colors/index.js
var neutral_element_colors_default = {
	__depends__: [element_colors_default, simulation_styles_default],
	__init__: ["neutralElementColors"],
	neutralElementColors: ["type", NeutralElementColors]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/inclusive-gateway-settings/InclusiveGatewaySettings.js
var SELECTED_COLOR = "--token-simulation-active-outgoing-flow-stroke-color";
var NOT_SELECTED_COLOR = "--token-simulation-inactive-outgoing-flow-stroke-color";
var COLOR_ID = "inclusive-gateway-settings";
function InclusiveGatewaySettings(eventBus, elementRegistry, elementColors, simulator, simulationStyles) {
	this._elementRegistry = elementRegistry;
	this._elementColors = elementColors;
	this._simulator = simulator;
	this._simulationStyles = simulationStyles;
	eventBus.on(TOGGLE_MODE_EVENT, (event) => {
		if (event.active) this.setDefaults();
		else this.reset();
	});
}
InclusiveGatewaySettings.prototype.setDefaults = function() {
	this._elementRegistry.filter((element) => {
		return is$1(element, "bpmn:InclusiveGateway");
	}).forEach((inclusiveGateway) => {
		if (inclusiveGateway.outgoing.filter(isSequenceFlow$1).length > 1) this._setGatewayDefaults(inclusiveGateway);
	});
};
InclusiveGatewaySettings.prototype.reset = function() {
	this._elementRegistry.filter((element) => {
		return is$1(element, "bpmn:InclusiveGateway");
	}).forEach((inclusiveGateway) => {
		if (inclusiveGateway.outgoing.filter(isSequenceFlow$1).length > 1) this._resetGateway(inclusiveGateway);
	});
};
InclusiveGatewaySettings.prototype.toggleSequenceFlow = function(gateway, sequenceFlow) {
	const activeOutgoing = this._getActiveOutgoing(gateway), defaultFlow = getDefaultFlow(gateway), nonDefaultFlows = getNonDefaultFlows(gateway);
	let newActiveOutgoing;
	if (activeOutgoing.includes(sequenceFlow)) newActiveOutgoing = without(activeOutgoing, sequenceFlow);
	else newActiveOutgoing = without(activeOutgoing, defaultFlow).concat(sequenceFlow);
	if (!newActiveOutgoing.length) {
		if (defaultFlow) newActiveOutgoing = [defaultFlow];
		else newActiveOutgoing = [nonDefaultFlows.find((flow) => flow !== sequenceFlow)];
	}
	this._setActiveOutgoing(gateway, newActiveOutgoing);
};
InclusiveGatewaySettings.prototype._getActiveOutgoing = function(gateway) {
	const { activeOutgoing } = this._simulator.getConfig(gateway);
	return activeOutgoing;
};
InclusiveGatewaySettings.prototype._setActiveOutgoing = function(gateway, activeOutgoing) {
	this._simulator.setConfig(gateway, { activeOutgoing });
	gateway.outgoing.filter(isSequenceFlow$1).forEach((outgoing) => {
		const style = !activeOutgoing || activeOutgoing.includes(outgoing) ? SELECTED_COLOR : NOT_SELECTED_COLOR;
		const stroke = this._simulationStyles.get(style);
		this._elementColors.add(outgoing, COLOR_ID, { stroke });
	});
};
InclusiveGatewaySettings.prototype._setGatewayDefaults = function(gateway) {
	const nonDefaultFlows = without(gateway.outgoing.filter(isSequenceFlow$1), getDefaultFlow(gateway));
	this._setActiveOutgoing(gateway, nonDefaultFlows);
};
InclusiveGatewaySettings.prototype._resetGateway = function(gateway) {
	this._simulator.setConfig(gateway, { activeOutgoing: void 0 });
};
InclusiveGatewaySettings.$inject = [
	"eventBus",
	"elementRegistry",
	"elementColors",
	"simulator",
	"simulationStyles"
];
function getDefaultFlow(gateway) {
	const defaultFlow = getBusinessObject(gateway).default;
	if (!defaultFlow) return;
	return gateway.outgoing.find((flow) => {
		return getBusinessObject(flow) === defaultFlow;
	});
}
function getNonDefaultFlows(gateway) {
	const defaultFlow = getDefaultFlow(gateway);
	return gateway.outgoing.filter((flow) => {
		return getBusinessObject(flow) !== defaultFlow;
	});
}
function without(array, element) {
	return array.filter((arrayElement) => arrayElement !== element);
}
// ../../node_modules/bpmn-js-token-simulation/lib/features/inclusive-gateway-settings/index.js
var inclusive_gateway_settings_default = {
	__depends__: [element_colors_default, simulation_styles_default],
	inclusiveGatewaySettings: ["type", InclusiveGatewaySettings]
};
// ../../node_modules/bpmn-js-token-simulation/lib/features/palette/Palette.js
function Palette(eventBus, canvas) {
	var self = this;
	this._canvas = canvas;
	this.entries = [];
	this._init();
	eventBus.on(TOGGLE_MODE_EVENT, function(context) {
		if (context.active) classes(self.container).remove("hidden");
		else classes(self.container).add("hidden");
	});
}
Palette.prototype._init = function() {
	this.container = domify("<div class=\"bts-palette hidden\"></div>");
	this._canvas.getContainer().appendChild(this.container);
};
Palette.prototype.addEntry = function(entry, index) {
	var childIndex = 0;
	this.entries.forEach(function(entry) {
		if (index >= entry.index) childIndex++;
	});
	this.container.insertBefore(entry, this.container.childNodes[childIndex]);
	this.entries.push({
		entry,
		index
	});
};
Palette.$inject = ["eventBus", "canvas"];
// ../../node_modules/bpmn-js-token-simulation/lib/base.js
var base_default = { __depends__: [
	simulator_default,
	animation_default,
	colored_scopes_default,
	context_pads_default,
	simulation_state_default,
	show_scopes_default,
	log_default,
	element_support_default,
	pause_simulation_default,
	reset_simulation_default,
	token_count_default,
	set_animation_speed_default,
	exclusive_gateway_settings_default,
	neutral_element_colors_default,
	inclusive_gateway_settings_default,
	{
		__init__: ["tokenSimulationPalette"],
		tokenSimulationPalette: ["type", Palette]
	}
] };
// ../../packages/bpmn-modeler/src/composition/presets/callerFeature.ts
function packagesOf(moddleExtensions) {
	return Object.fromEntries(Object.entries(moddleExtensions).filter(([, extension]) => extension != null));
}
function callerFeature({ additionalModules, moddleExtensions }) {
	return {
		id: "caller",
		modules: additionalModules ?? [],
		...moddleExtensions != null && { moddleExtensions: packagesOf(moddleExtensions) }
	};
}
export { BaseViewer as $, getChildLanes as A, toPlaneId as B, outline_default as C, lineIntersect as D, ImportDockingFix as E, keep_selection_visible_default as F, hasCompensateEventDefinition as G, getRoundRectPath as H, Viewer as I, hasEventDefinition as J, hasErrorEventDefinition as K, getPlaneIdFromShape as L, getParent as M, isDirectionHorizontal as N, collectLanes as O, NavigatedViewer as P, isInterrupting$1 as Q, getShapeIdFromPlane as R, initOrTeardown as S, BpmnUpdater as T, collectElementsAnnotations as U, getCirclePath as V, getElementAnnotations as W, isExpanded as X, isEventSubProcess$1 as Y, isHorizontal as Z, requireOneKeyPerModdlePrefix as _, TOGGLE_MODE_EVENT as a, createReporter as b, SimulationControlsModule as c, PANEL_ENTRIES_IGNORE_DISABLED as d, SimpleBpmnModdle as et, isInClosedListItem as f, minimap as g, applyReadonly as h, ToggleOnIcon as i, getLanesRoot as j, computeLanesResize as k, SimulateIslandModule as l, singleElementId as m, base_default as n, OPEN_SCRIPT_EDITORS_STORE as nt, behaviors_default as o, PanelShownElement as p, hasEscalationEventDefinition as q, ToggleOffIcon as r, installForDiagramLifetime as rt, behaviors_default$1 as s, callerFeature as t, dist_exports as tt, propertiesPanel as u, buildSurface as v, UpdateFlowNodeRefsHandler as w, normalizeMode as x, createSurface as y, isPlane as z };
