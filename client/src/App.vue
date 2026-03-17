<template>
	<nav class="bg-gray-800 p-4 text-white flex gap-4">
		<router-link to="/" class="hover:text-blue-400">Accueil</router-link>
		<router-link to="/forfaits" class="hover:text-blue-400">Forfaits</router-link>
		<router-link to="/a-propos" class="hover:text-blue-400">À Propos</router-link>
	</nav>
	<router-view />
</template>
