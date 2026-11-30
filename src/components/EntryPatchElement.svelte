<script lang="ts">
	import {
		Archive,
		FilePen,
		FileText,
		NotebookPen,
		SquareArrowRightEnter,
		SquareAsterisk,
		SquareCheck,
		SquareX
	} from "@lucide/svelte";

	import { renderTextareaContent } from "$lib/utils";
	import { EEntryPatchStatus, EEntryPatchType, type EntryPatch } from "$models/patch.model";

	interface Props {
		patch: EntryPatch;
		showEntry?: boolean;
	}

	let { patch, showEntry }: Props = $props();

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
			icon: SquareAsterisk,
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

	let formattedComment = $derived(renderTextareaContent(patch.comment ?? ""));
</script>

<article>
	<a href={`/manage/${patch.entryId}/patches/${patch.id}`}>
		<p class="text">
			{@html formattedComment}
		</p>
	</a>

	<p class="meta">
		<span style="color: var(--color-{type.color})" title="Typ">
			<type.icon size={20} strokeWidth={2.5} />
			{type.name}
		</span>
		<span class="dot">·</span>
		<span style="color: var(--color-{status.color})" title="Status">
			<status.icon size={20} strokeWidth={2.5} />
			{status.name}
		</span>
		<span class="dot">·</span>
		<time datetime={patch.timestamp}>
			{timestamp}
		</time>
	</p>
</article>

<style lang="scss">
	@use "../scss/shadows" as *;

	article {
		display: flex;
		flex-direction: column;
		border-radius: 4px;
		background-color: var(--color-background-bright);
		box-shadow: $surface-shadow-soft;
		border-radius: 4px;
		padding: 8px 10px;
		gap: 10px;

		p {
			margin: 0;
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
				font-size: 1.2rem;
				font-weight: 500;
			}
		}

		p.meta {
			display: flex;
			gap: 7px;
			align-items: center;
			flex-wrap: wrap;
			font-size: 1rem;

			span {
				display: flex;
				align-items: flex-start;
				gap: 5px;
				font-weight: 500;
			}

			span.dot {
				font-weight: 500;
				opacity: 0.45;
			}

			time {
				font-weight: 500;
				opacity: 0.8;
			}
		}
	}
</style>
