import { Ut as createFlushableDebounceInput } from "./editorLayout-DUcla3zo.js";
import { U as EditorView } from "./index.esm-nEKdEODl.js";
import { f as isInClosedListItem, m as singleElementId, p as PanelShownElement } from "./callerFeature-DNBjvNzS.js";
var TYPED_INPUT_TYPES = new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password",
	"number"
]);
function takesTypedText(editable) {
	return !(editable instanceof HTMLInputElement) || TYPED_INPUT_TYPES.has(editable.type);
}
function panelEditableOf(node) {
	if (!(node instanceof HTMLElement) || !node.closest(".bio-properties-panel, .bio-properties-panel-popup")) return;
	if (node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement) return takesTypedText(node) ? node : void 0;
	return node.closest(".cm-content") ?? void 0;
}
function isTextControl(editable) {
	return editable instanceof HTMLInputElement || editable instanceof HTMLTextAreaElement;
}
function codeMirrorOf(editable) {
	return EditorView.findFromDOM(editable);
}
function isFieldReady(editable) {
	return editable.isConnected && (isTextControl(editable) || codeMirrorOf(editable) !== null);
}
function isFieldWritable(editable) {
	if (isTextControl(editable)) return takesTypedText(editable) && !editable.disabled && !editable.readOnly;
	const view = codeMirrorOf(editable);
	return view !== null && !view.state.readOnly && editable.getAttribute("contenteditable") === "true";
}
function readFieldText(editable) {
	if (isTextControl(editable)) return editable.value;
	return codeMirrorOf(editable)?.state.doc.toString();
}
function readFieldSelection(editable) {
	if (isTextControl(editable)) {
		const end = editable.value.length;
		return {
			start: editable.selectionStart ?? end,
			end: editable.selectionEnd ?? end
		};
	}
	const range = codeMirrorOf(editable)?.state.selection.main;
	return {
		start: range?.from ?? 0,
		end: range?.to ?? 0
	};
}
function writeFieldText(editable, text, selection) {
	if (isTextControl(editable)) {
		editable.focus({ preventScroll: true });
		if (text !== void 0) {
			editable.value = text;
			editable.dispatchEvent(new Event("input", { bubbles: true }));
		}
		if (editable.selectionStart !== null) editable.setSelectionRange(selection.start, selection.end);
		return;
	}
	const view = codeMirrorOf(editable);
	if (!view) return;
	view.focus();
	view.dispatch({
		changes: text === void 0 ? void 0 : {
			from: 0,
			to: view.state.doc.length,
			insert: text
		},
		selection: {
			anchor: selection.start,
			head: selection.end
		}
	});
}
// ../../libs/properties-panel/src/debounceInput/panelFieldBlurGuard.ts
var BLUR_EVENTS = ["blur", "focusout"];
function blurPanelFieldWithoutCommit() {
	const focused = document.activeElement;
	if (!(focused instanceof HTMLElement) || !focused.closest(".bio-properties-panel, .bio-properties-panel-popup")) return false;
	const holdBack = (event) => event.stopImmediatePropagation();
	for (const type of BLUR_EVENTS) focused.addEventListener(type, holdBack, { capture: true });
	try {
		focused.blur();
	} finally {
		for (const type of BLUR_EVENTS) focused.removeEventListener(type, holdBack, { capture: true });
	}
	return true;
}
var NOT_DRAWN = { kind: "waiting" };
function entryOf(fieldId) {
	return document.querySelector(`.bio-properties-panel [data-entry-id="${CSS.escape(fieldId)}"]`);
}
function popupEditableOf(fieldId) {
	const named = document.querySelector(`.bio-properties-panel-popup [name="${CSS.escape(fieldId)}"]`);
	if (named instanceof HTMLTextAreaElement || named instanceof HTMLInputElement) return named;
	const content = named?.querySelector(".cm-content");
	return content && isFieldReady(content) ? content : void 0;
}
function delay(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
var PanelFieldRestore = class {
	constructor(eventBus, origins, hold) {
		this.origins = origins;
		this.hold = hold;
		this.announcedSinceCancel = new Set();
		this.unsettledUpdates = 0;
		eventBus.on("propertiesPanel.updated", ({ element }) => {
			const id = singleElementId(element);
			if (id !== void 0) this.announcedSinceCancel.add(id);
			this.unsettledUpdates++;
			setTimeout(() => this.unsettledUpdates--, 0);
		});
	}
	focusedField() {
		const focused = document.activeElement;
		const editable = panelEditableOf(focused);
		const fieldId = this.origins.entryOf(focused);
		const text = editable && readFieldText(editable);
		if (!editable || fieldId === void 0 || text === void 0) return;
		return {
			elementId: this.origins.panelElementId,
			fieldId,
			text,
			selection: readFieldSelection(editable),
			inPopup: !!editable.closest(".bio-properties-panel-popup")
		};
	}
	cancelled() {
		this.announcedSinceCancel = new Set();
		this.cancelledEditable = panelEditableOf(document.activeElement) ?? this.cancelledEditable;
	}
	readField(target) {
		if (this.hold.userHasMoved) return { kind: "moved" };
		const shown = this.announcedSinceCancel.has(target.elementId) && this.origins.panelElementId === target.elementId && this.unsettledUpdates === 0;
		const entry = shown ? entryOf(target.fieldId) : void 0;
		if (!shown) return NOT_DRAWN;
		if (!entry) return { kind: "absent" };
		const editable = this.inlineEditable(entry, target.fieldId);
		if (!editable) return NOT_DRAWN;
		const text = readFieldText(editable);
		if (!isFieldWritable(editable) || text === void 0) return { kind: "absent" };
		return isInClosedListItem(editable) ? {
			kind: "hidden",
			text
		} : {
			kind: "found",
			text
		};
	}
	async openPopup(target, signal) {
		const button = entryOf(target.fieldId)?.querySelector(".bio-properties-panel-open-feel-popup");
		if (!button || this.hold.userHasMoved) return false;
		this.hold.expectHandOver();
		button.click();
		for (let tick = 0; tick < 60 && !signal.aborted; tick++) {
			if (popupEditableOf(target.fieldId)) return true;
			await delay(16);
		}
		return !signal.aborted && popupEditableOf(target.fieldId) !== void 0;
	}
	writeField(target, write) {
		const entry = entryOf(target.fieldId);
		const editable = write.inPopup ? popupEditableOf(target.fieldId) : entry && this.inlineEditable(entry, target.fieldId);
		if (this.hold.userHasMoved || !editable || !isFieldWritable(editable)) return false;
		const caught = this.hold.handOver(() => editable.focus({ preventScroll: true }));
		const shown = write.text ?? readFieldText(editable) ?? "";
		const { start, end } = write.selection;
		const text = caught ? shown.slice(0, start) + caught + shown.slice(end) : write.text;
		const caret = start + caught.length;
		writeFieldText(editable, text, caught ? {
			start: caret,
			end: caret
		} : write.selection);
		return true;
	}
	inlineEditable(entry, fieldId) {
		const editable = entry.querySelector(`#${CSS.escape(`bio-properties-panel-${fieldId}`)}`);
		return editable && editable !== this.cancelledEditable && isFieldReady(editable) ? editable : void 0;
	}
};
// ../../libs/properties-panel/src/debounceInput/panelFieldStartText.ts
var BEFORE_INPUT_EVENTS = [
	"focusin",
	"keydown",
	"beforeinput",
	"paste",
	"cut",
	"drop",
	"compositionstart"
];
function hasLocalError(editable) {
	return editable.closest("[data-entry-id]")?.classList.contains("has-error") ?? false;
}
var PanelFieldStartTexts = class {
	constructor() {
		this.textBefore = new WeakMap();
		this.runStart = new WeakMap();
		this.record = (event) => {
			const editable = panelEditableOf(event.target);
			const text = editable && readFieldText(editable);
			if (editable && text !== void 0) this.textBefore.set(editable, text);
		};
		for (const type of BEFORE_INPUT_EVENTS) document.addEventListener(type, this.record, true);
	}
	startOfRun(editable, waiting) {
		if (waiting || !editable) return waiting?.startText;
		const start = hasLocalError(editable) ? this.runStart.get(editable) ?? this.textBefore.get(editable) : this.textBefore.get(editable);
		if (start !== void 0) this.runStart.set(editable, start);
		return start;
	}
	dispose() {
		for (const type of BEFORE_INPUT_EVENTS) document.removeEventListener(type, this.record, true);
	}
};
// ../../libs/properties-panel/src/debounceInput/panelFocusHold.ts
var HOLDER_STYLE = "position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;overflow:hidden;resize:none;pointer-events:none;clip-path:inset(50%)";
var PanelFocusHold = class {
	constructor() {
		this.moved = false;
		this.handingOver = false;
		this.lostFocus = () => {
			if (!this.handingOver) {
				const holder = this.holder;
				this.moved = true;
				this.release(false);
				queueMicrotask(() => holder?.remove());
			}
		};
		this.pressed = () => this.userMoved();
		this.hideFromFocusTraps = (event) => {
			if (event.target === this.holder) event.stopImmediatePropagation();
		};
	}
	hold() {
		if (this.holder && document.activeElement === this.holder) return;
		this.release();
		this.moved = false;
		const holder = document.createElement("textarea");
		holder.className = "miragon-panel-input-hold";
		holder.tabIndex = -1;
		holder.setAttribute("aria-hidden", "true");
		holder.setAttribute("style", HOLDER_STYLE);
		holder.addEventListener("blur", this.lostFocus);
		document.addEventListener("pointerdown", this.pressed, true);
		window.addEventListener("focusin", this.hideFromFocusTraps, true);
		document.body.append(holder);
		this.holder = holder;
		holder.focus({ preventScroll: true });
	}
	get userHasMoved() {
		return this.moved;
	}
	expectHandOver() {
		this.handingOver = true;
	}
	handOver(focus) {
		const caught = this.holder?.value ?? "";
		this.handingOver = true;
		try {
			focus();
		} finally {
			this.release();
		}
		return caught;
	}
	release(removeHolder = true) {
		this.handingOver = false;
		document.removeEventListener("pointerdown", this.pressed, true);
		window.removeEventListener("focusin", this.hideFromFocusTraps, true);
		const holder = this.holder;
		this.holder = void 0;
		holder?.removeEventListener("blur", this.lostFocus);
		if (removeHolder) holder?.remove();
	}
	userMoved() {
		this.moved = true;
		this.release();
	}
};
// ../../libs/properties-panel/src/debounceInput/panelInputDescription.ts
var PanelInputOrigins = class {
	constructor(eventBus, startTexts) {
		this.startTexts = startTexts;
		this.shown = new PanelShownElement(eventBus);
		eventBus.on("propertiesPanelPopup.open", ({ config }) => {
			this.popupEntryId = typeof config?.entryId === "string" ? config.entryId : void 0;
		});
		eventBus.on("propertiesPanelPopup.close", () => {
			this.popupEntryId = void 0;
		});
	}
	get panelElementId() {
		return this.shown.elementId;
	}
	entryOf(focused) {
		return focused?.closest("[data-entry-id]")?.dataset.entryId ?? this.popupEntryId;
	}
	describe(waiting) {
		const focused = document.activeElement;
		return {
			elementId: this.shown.elementId,
			fieldId: this.entryOf(focused),
			startText: this.startTexts.startOfRun(panelEditableOf(focused), waiting)
		};
	}
};
function panelInputText([value]) {
	if (typeof value === "string") return value;
	if (typeof value === "number") return String(value);
	if (value instanceof HTMLInputElement || value instanceof HTMLTextAreaElement || value instanceof HTMLSelectElement) return value.value;
}
function debounceInputFactory(eventBus) {
	const startTexts = new PanelFieldStartTexts();
	const origins = new PanelInputOrigins(eventBus, startTexts);
	const hold = new PanelFocusHold();
	const restore = new PanelFieldRestore(eventBus, origins, hold);
	eventBus.on("diagram.destroy", () => {
		startTexts.dispose();
		hold.release();
	});
	const debounceInput = createFlushableDebounceInput(600, {
		describeCall: (waiting) => origins.describe(waiting),
		describeValue: panelInputText
	});
	const cancel = debounceInput.cancel;
	return Object.assign(debounceInput, {
		cancel: () => {
			const dropped = cancel();
			restore.cancelled();
			const textField = panelEditableOf(document.activeElement) !== void 0;
			if (blurPanelFieldWithoutCommit() && textField) hold.hold();
			return dropped;
		},
		focusedField: () => restore.focusedField(),
		readField: restore.readField.bind(restore),
		openPopup: restore.openPopup.bind(restore),
		writeField: restore.writeField.bind(restore)
	});
}
debounceInputFactory.$inject = ["eventBus"];
var FlushableDebounceInputModule = {
	__init__: ["debounceInput"],
	debounceInput: ["factory", debounceInputFactory]
};
export { FlushableDebounceInputModule as t };
