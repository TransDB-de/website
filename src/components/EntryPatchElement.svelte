<script lang="ts">
	import {
		Archive,
		FilePen,
		FileText,
		NotebookPen,
		SquareArrowRightEnter,
		SquareAsterisk,
		SquareCheck,
		SquareDashed,
		SquareDashedPlus,
		SquareX,
		User
	} from "@lucide/svelte";

	import { renderTextareaContent } from "$lib/utils";
	import { EEntryPatchStatus, EEntryPatchType, type EntryPatch } from "$models/patch.model";
	import { text } from "@sveltejs/kit";
	import { usercache } from "$lib/store";
	import Dot from "./typography/Dot.svelte";

	interface Props {
		patch: EntryPatch;
		showEntry?: boolean;
		showFullText?: boolean;
	}

	let { patch, showEntry, showFullText }: Props = $props();

	let timestamp = $derived(
		patch.timestamp
			? new Intl.DateTimeFormat("de-DE", {
					day: "2-digit",
					month: "2-digit",
					year: "numeric",
					hour: "2-digit",
					minute: "2-digit"
				}).format(new Date(patch.timestamp))
			: null
	);

	const statusMapping = {
		[EEntryPatchStatus.Open]: {
			icon: SquareDashedPlus,
			name: "Offen",
			color: "edge-highlight"
		},
		[EEntryPatchStatus.Accepted]: {
			icon: SquareCheck,
			name: "Angenommen",
			color: "edge-success"
		},
		[EEntryPatchStatus.Rejected]: {
			icon: SquareX,
			name: "Abgelehnt",
			color: "edge-warn"
		}
	};

	const typeMapping = {
		[EEntryPatchType.DirectEdit]: {
			icon: FilePen,
			name: "Direkte Bearbeitung",
			color: "edge-highlight"
		},
		[EEntryPatchType.ProposedPatch]: {
			icon: NotebookPen,
			name: "Änderungsvorschlag",
			color: "edge-special"
		},
		[EEntryPatchType.ProposedRemoval]: {
			icon: Archive,
			name: "Archivierungsvorschlag",
			color: "edge-warn"
		}
	};

	/*const dataOriginMapping = {
		[EDataOrigin.User]: {
			icon: HeartHandshake,
			name: "Community"
		},
		[EDataOrigin.Member]: {
			icon: User,
			name: "Teammitglied"
		},
		[EDataOrigin.Machine]: {
			icon: Bot,
			name: "Maschine"
		}
	};*/

	const status = $derived.by(() => statusMapping[patch.status]);
	//const origin = $derived.by(() => dataOriginMapping[proposal.origin]);
	const type = $derived.by(() => typeMapping[patch.type]);

	let formattedComment = $derived.by(() => {
		var txt = renderTextareaContent(patch.comment ?? "");

		if (txt.length > 140 && !showFullText) {
			return txt.substring(0, 140) + "...";
		} else {
			return txt;
		}
	});

	let username = $derived(
		patch.userId && $usercache ? $usercache.find((u) => u.id === patch.userId)?.name : null
	);
</script>

<article>
	<a href={`/manage/${patch.entryId}/patches/${patch.id}`}>
		<p class="text">
			{@html formattedComment}
		</p>
	</a>

	{#if showEntry && patch.entryName}
		<a class="entry" href={`/manage/${patch.entryId}`}>
			<FileText size={20} />
			{patch.entryName}
		</a>
	{/if}

	<p class="meta">
		<span style="color: var(--color-{type.color})" title="Typ">
			<type.icon size={20} strokeWidth={2.5} />
			{type.name}
		</span>
		<Dot />

		{#if patch.type !== EEntryPatchType.DirectEdit}
			<span style="color: var(--color-{status.color})" title="Status">
				<status.icon size={20} strokeWidth={2.5} />
				{status.name}
			</span>
			<Dot />
		{/if}

		<time datetime={patch.timestamp}>
			{timestamp}
		</time>
		{#if patch.userId}
			<Dot />
			<span class="user">
				<User size={20} strokeWidth={2.5} />
				{username}
			</span>
		{/if}
	</p>
</article>

<style lang="scss">
	@use "../scss/shadows" as *;

	article {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		border-radius: 4px;
		background-color: var(--color-background-bright);
		box-shadow: $surface-shadow-soft;
		border-radius: 4px;
		padding: 8px 10px;
		gap: 10px;

		p {
			margin: 0;
		}

		a.entry {
			gap: 5px;
			font-weight: 500;
			text-decoration: underline;
		}

		a {
			color: inherit;
			text-decoration: none;
			display: flex;
			align-items: center;

			&:hover {
				text-decoration: underline;
			}

			p {
				font-size: 1rem;
				font-weight: 500;
			}
		}

		p.meta {
			display: flex;
			gap: 7px;
			align-items: center;
			flex-wrap: wrap;
			font-size: 0.9rem;

			span {
				display: flex;
				align-items: flex-start;
				gap: 5px;
				font-weight: 500;
			}

			time,
			span.user {
				font-weight: 500;
				opacity: 0.8;
			}
		}
	}
</style>
