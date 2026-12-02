<script lang="ts">
	import { onMount } from "svelte";
	import type { PageProps } from "./$types";
	import { EEntryPatchStatus, type EntryPatchDetailResponse } from "$models/patch.model";
	import axios from "axios";
	import { apiRequestHandler, type ApiRequestHandlerResult } from "$lib/apiRequestHandler";
	import { popupError, popupOk, popupWarn } from "$components/popup.svelte";
	import { t } from "$lib/localization.svelte";
	import PrimaryHeading from "$components/typography/PrimaryHeading.svelte";
	import SecondaryHeading from "$components/typography/SecondaryHeading.svelte";
	import EntryPatchElement from "$components/EntryPatchElement.svelte";
	import InfoWarning from "$components/typography/InfoWarning.svelte";
	import Loader from "$components/elements/loader.svelte";
	import Button from "$components/elements/button.svelte";
	import { Check, Trash, X } from "@lucide/svelte";
	import { prompt } from "$components/prompt.svelte";
	import { goto } from "$app/navigation";
	import EntryPatchDataTable from "$components/EntryPatchDataTable.svelte";

	let { params }: PageProps = $props();

	let patchResponse = $state<EntryPatchDetailResponse | null>(null);

	let loading = $state(true);

	onMount(async () => {
		const result = await apiRequestHandler(
			axios.get<EntryPatchDetailResponse>("manage/entry-patches/" + params.patchId)
		);

		result.handleErrors({
			404: () => popupError(t("errors.entryNotFound")),
			default: () => popupError(`${t("errors.unknown")}`)
		});

		if (result.success && result.data) {
			patchResponse = result.data;

			patchResponse.patch.entryName = patchResponse.currentEntry.name;

			loading = false;
			return;
		}
	});

	async function changeStatus(accept: boolean) {
		let comment = undefined;

		if (accept === false) {
			const result = await prompt("Vorschlag ablehnen?", {
				label: "Begründung",
				placeholder: "Warum soll dieser Vorschlag abgelehnt werden?",
				required: true,
				destructive: true
			});

			if (result) {
				comment = result;
			} else {
				return;
			}
		}

		var request: Promise<ApiRequestHandlerResult<any>>;

		if (accept) {
			request = apiRequestHandler(
				axios.patch(`/manage/entry-patches/${patchResponse?.patch?.id}/accept`)
			);
		} else {
			request = apiRequestHandler(
				axios.patch(`/manage/entry-patches/${patchResponse?.patch?.id}/reject`, {
					comment
				})
			);
		}

		const result = await request;

		result.handleErrors({
			404: () => popupError(t("errors.entryNotFound")),
			400: () => popupWarn("Kann nicht geändert werden, Vorschlag bereits verarbeitet"),
			default: () => popupError(`${t("errors.unknown")}`)
		});

		if (result.success) {
			if (accept) {
				popupOk("Änderungsvorschlag angenommen und angewandt");
			} else {
				popupOk("Änderungsvorschlag abgelehnt");
			}

			goto(`/manage/${params.id}`);
		}
	}

	async function deleteProposal() {
		const confirmed = await prompt("Änderungsvorschlag wirklich unwiederruflich löschen?", {
			label: "Begründung",
			placeholder: "Warum soll dieser Vorschlag gelöscht werden?",
			required: true,
			destructive: true
		});

		if (!confirmed) return;

		const result = await apiRequestHandler(
			axios.delete(`/manage/entry-patches/${patchResponse?.patch?.id}`, {
				data: { comment: confirmed }
			})
		);

		result.handleErrors({
			404: () => popupError(t("errors.entryNotFound")),
			400: () => popupWarn("Kann nicht gelöscht werden"),
			default: () => popupError(`${t("errors.unknown")}`)
		});

		if (result.success) {
			popupOk("Änderungsvorschlag gelöscht");
			goto(`/manage/${params.id}`);
		}
	}
</script>

<svelte:head>
	<title>Trans*DB</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="content">
	{#if !loading && patchResponse}
		<PrimaryHeading underline>Änderungsvorschlag</PrimaryHeading>

		<EntryPatchElement patch={patchResponse.patch!} showFullText showEntry />

		<SecondaryHeading underline>Datenvergleich</SecondaryHeading>

		<EntryPatchDataTable patch={patchResponse.patch} entry={patchResponse.currentEntry} />

		{#if patchResponse.patch.status === EEntryPatchStatus.Open}
			<SecondaryHeading underline>Aktionen</SecondaryHeading>

			<section>
				<Button light color="edge-success" onclick={() => changeStatus(true)}>
					<Check />
					Annehmen
				</Button>
				<Button light color="edge-warn" onclick={() => changeStatus(false)}>
					<X />
					Ablehnen
				</Button>

				<Button light color="edge-error" onclick={deleteProposal}>
					<Trash />
					Löschen
				</Button>
			</section>
		{/if}
	{:else if !loading}
		<InfoWarning>Vorschlag konnte nicht geladen werden</InfoWarning>
	{:else}
		<Loader class="single-entry-view-loader" dark big />
	{/if}
</div>

<style lang="scss">
	@use "../../../../../scss/content" as *;
	@use "../../../../../scss/lengths" as *;
	@use "../../../../../scss/mixins" as *;

	.content {
		gap: 20px;
	}

	section {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}
</style>
