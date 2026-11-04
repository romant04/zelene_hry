<script lang="ts">
	import '../../app.postcss';
	import '../../main.css';
	import AppFooter from './components/layout/layout-footer.svelte';
	import Header from './components/layout/header.svelte';
	import { auth, updateUserState } from '../../stores/auth';
	import { navigating } from '$app/state';
	import Toast from './components/toast.svelte';
	import { onMount } from 'svelte';
	import type { Socket } from 'socket.io-client';
	import { createNotificationSocket } from '$lib/socket';
	import { clearSocket } from '../../utils/socket';
	import { notifications, updateNotifications } from '../../stores/notifications';
	import type { Notification } from '../../types/notificationMessage';
	import { API } from '../../constants/urls';

	interface Props {
		data: { token: string | null };
		children?: import('svelte').Snippet;
	}

	let { data, children }: Props = $props();
	let notificationSocket: Socket | null = null;

	onMount(() => {
		if (localStorage.getItem('out-of-service')) {
			updateUserState(); // Test if service is back online
		}
	});

	async function fetchNotifications() {
		if (!$auth.data?.id) return;

		const res = await fetch(`${API}/api/notifications`, {
			headers: {
				Authorization: `Bearer ${localStorage.getItem('token')}`
			}
		});

		if (res.ok) {
			updateNotifications(await res.json());
		}
	}

	// Notifications sent while the socket was down (sleeping tab, network drop) are only in the DB
	function handleVisibilityChange() {
		if (document.visibilityState === 'visible') {
			if (notificationSocket && !notificationSocket.connected) notificationSocket.connect();
			fetchNotifications();
		}
	}

	// Only the id, so unrelated auth updates don't recreate the socket
	let userId = $derived($auth.data?.id);

	$effect(() => {
		if (!userId) return;

		const socket = createNotificationSocket(userId);
		notificationSocket = socket;

		// Fires on the first connect and on every reconnect
		socket.on('connect', fetchNotifications);
		socket.on('receiveNotification', (notification: Notification) => {
			notifications.update((current) =>
				current.some((n) => n.notificationId === notification.notificationId)
					? current // Ignore duplicate notifications
					: [...current, notification]
			);
		});
		document.addEventListener('visibilitychange', handleVisibilityChange);

		return () => {
			document.removeEventListener('visibilitychange', handleVisibilityChange);
			clearSocket(socket);
			notificationSocket = null;
		};
	});
</script>

<Header />

<main class="main h-full pt-[4.5rem]">
	{#if navigating.to}
		<div class="fixed top-0 left-0 z-[100] h-1 w-full bg-surface-800">
			<div class="h-full bg-primary-500 animate-progress"></div>
		</div>
	{/if}
	<Toast />
	{@render children?.()}
</main>

<!-- Footer -->
<AppFooter />

<style>
	@keyframes progress {
		0% {
			width: 0%;
		}
		100% {
			width: 95%;
		}
	}
	.animate-progress {
		animation: progress 2s ease-out forwards;
	}
</style>
