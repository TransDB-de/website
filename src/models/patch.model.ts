import type { Entry } from "./entry.model";

export enum EEntryPatchStatus {
	Open = "Open",
	Accepted = "Accepted",
	Rejected = "Rejected"
}

export enum EEntryPatchStatusFilter {
	All = "All",
	Open = "Open",
	Finished = "Finished"
}

export enum EEntryPatchType {
	DirectEdit = "DirectEdit",
	ProposedPatch = "ProposedPatch",
	ProposedRemoval = "ProposedRemoval"
}

export interface AcceptEntryPatchRequest {
	comment: string;
	decisions: EntryPatchData | null;
}

export interface FieldPatch<T> {
	originalValue: T | null;
	newValue: T | null;
	patchAccepted: boolean;
}

export interface ListPatchItem<T> {
	value: T;
	patchAccepted: boolean;
}

export interface ListPatch<T> {
	added: ListPatchItem<T>[];
	removed: ListPatchItem<T>[];
}

export interface EntryPatchDataAddress {
	city: FieldPatch<string> | null;
	plz: FieldPatch<string> | null;
	street: FieldPatch<string> | null;
	house: FieldPatch<string> | null;
}

export interface EntryPatchData {
	type: FieldPatch<string> | null;
	name: FieldPatch<string> | null;
	address: EntryPatchDataAddress | null;
	contact: FieldPatch<object> | null;
	website: FieldPatch<string> | null;
	email: FieldPatch<string> | null;
	telephone: FieldPatch<string> | null;
	accessible: FieldPatch<boolean | null> | null;
	offers: ListPatch<string[]> | null;
	attributes: ListPatch<string[]> | null;
	subject: FieldPatch<string | null> | null;
	specials: FieldPatch<string> | null;
}

export interface EntryPatch {
	id: string;
	entryId: string;
	status: EEntryPatchStatus;
	type: EEntryPatchType;
	comment: string;
	userId: string | null;
	timestamp: string;
	patch: EntryPatchData | null;
	entryName?: string | null;
}

export interface EntryPatchResponse {
	revocationToken: string;
	patchId: string;
}

export interface EntryPatchDetailResponse {
	patch: EntryPatch;
	currentEntry: Entry;
}
