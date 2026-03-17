<template>
	<div class="p-8 max-w-6xl mx-auto">
		<h1 class="text-3xl font-bold mb-8 text-gray-800">Gestion des Forfaits</h1>

		<section class="bg-white p-6 rounded-xl shadow-md border border-gray-100 mb-12">
			<h2 class="text-xl font-semibold mb-4" :class="editingId ? 'text-yellow-600' : 'text-blue-600'">
				{{ editingId ? 'Modifier le forfait' : 'Ajouter un nouveau forfait' }}
			</h2>
			<form @submit.prevent="saveForfait" class="grid grid-cols-1 md:grid-cols-2 gap-4">
				<input v-model="form.nom" placeholder="Nom du forfait (ex: Séjour à Rome)" class="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
				<input v-model="form.categorie" placeholder="Catégorie (Plage, Aventure...)" class="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
				<input v-model="form.prix" type="number" placeholder="Prix ($)" class="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
				<input v-model="form.image" placeholder="URL de l'image" class="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
				<textarea v-model="form.description" placeholder="Description du voyage..." class="p-3 border rounded-lg md:col-span-2 h-24 focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
				
				<div class="md:col-span-2 flex gap-2">
					<button type="submit" :class="editingId ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-blue-600 hover:bg-blue-700'" class="flex-grow text-white font-bold py-3 rounded-lg transition">
						{{ editingId ? 'Mettre à jour le forfait' : 'Enregistrer le forfait' }}
					</button>
					<button v-if="editingId" @click="cancelEdit" type="button" class="bg-gray-400 text-white px-6 py-3 rounded-lg hover:bg-gray-500 transition">
						Annuler
					</button>
				</div>
			</form>
		</section>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			<div v-for="f in forfaits" :key="f.id" class="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col">
				<img :src="f.image || 'https://via.placeholder.com/400x250?text=No+Image'" class="w-full h-48 object-cover" alt="voyage" />
				<div class="p-5 flex-grow">
					<div class="flex justify-between items-start mb-2">
						<h3 class="font-bold text-xl text-gray-900">{{ f.nom }}</h3>
						<span class="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded uppercase font-bold">{{ f.categorie }}</span>
					</div>
					<p class="text-gray-600 text-sm line-clamp-3 mb-4">{{ f.description }}</p>
					<div class="flex justify-between items-center mt-auto">
						<span class="text-2xl font-black text-green-600">{{ f.prix }}$</span>
						<div class="flex gap-3">
							<button @click="startEdit(f)" class="text-yellow-600 hover:text-yellow-800 font-medium text-sm flex items-center gap-1">
								Modifier
							</button>
							<button @click="deleteForfait(f.id)" class="text-red-500 hover:text-red-700 font-medium text-sm flex items-center gap-1">
								Supprimer
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const forfaits = ref([]);
const editingId = ref(null);
const form = ref({
	nom: '',
	description: '',
	prix: '',
	image: '',
	categorie: ''
});

const API_URL = 'http://localhost:3000/api/forfaits';

const fetchForfaits = async () => {
	try {
		const res = await axios.get(API_URL);
		forfaits.value = res.data;
	} catch (error) {
		console.error("Erreur lors de la récupération:", error);
	}
};

const startEdit = (forfait) => {
	editingId.value = forfait.id;
	form.value = { ...forfait };
	window.scrollTo({ top: 0, behavior: 'smooth' });
};

const cancelEdit = () => {
	editingId.value = null;
	form.value = { nom: '', description: '', prix: '', image: '', categorie: '' };
};

const saveForfait = async () => {
	try {
		if (editingId.value) {
			// UPDATE
			await axios.post(`${API_URL}/update/${editingId.value}`, form.value);
			editingId.value = null;
		} else {
			// CREATE
			await axios.post(API_URL, form.value);
		}
		
		form.value = { nom: '', description: '', prix: '', image: '', categorie: '' };
		fetchForfaits();
	} catch (error) {
		console.error("Erreur lors de la sauvegarde:", error);
		alert("Erreur lors de l'opération");
	}
};

const deleteForfait = async (id) => {
	if (confirm('Voulez-vous vraiment supprimer ce forfait ?')) {
		try {
			await axios.delete(`${API_URL}/${id}`);
			fetchForfaits();
		} catch (error) {
			alert("Erreur lors de la suppression");
		}
	}
};

onMounted(fetchForfaits);
</script>

<style scoped>
.line-clamp-3 {
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;  
	overflow: hidden;
}
</style>