import {
	getScouts,
	findScoutById,
	addScout,
	updateScout,
	deleteScout
} from "./data/state.js";
import { validateInput } from "./utils/helpers.js";
import { simulateSaveProcess } from "./utils/asyncSim.js";
import {
	renderTable,
	renderErrors,
	setStatusMessage
} from "./ui/render.js";

const form = document.querySelector("#scout-form");
const editIdInput = document.querySelector("#edit-id");
const namaInput = document.querySelector("#nama");
const usiaInput = document.querySelector("#usia");
const posisiInput = document.querySelector("#posisi");
const kakiInput = document.querySelector("#kaki");
const ratingInput = document.querySelector("#rating");
const hargaInput = document.querySelector("#harga");

const handleEditClick = (id) => {
	const player = findScoutById(id);
	if (!player) return;

	editIdInput.value = String(player.id);
	namaInput.value = player.nama;
	usiaInput.value = String(player.usia);
	posisiInput.value = player.posisi;
	kakiInput.value = player.kaki;
	ratingInput.value = String(player.rating);
	hargaInput.value = String(player.harga);

	renderErrors({});
	setStatusMessage(`Mode Edit: Mengubah data ${player.nama}`);
};

const handleDeleteClick = async (id) => {
	try {
		setStatusMessage("Menghapus data...");
		const msg = await simulateSaveProcess("menghapus");
		deleteScout(id);
		refreshApp();
		setStatusMessage(msg);
	} catch (error) {
		setStatusMessage(error.message);
	}
};

const refreshApp = () => {
	renderTable(getScouts(), {
		onEdit: handleEditClick,
		onDelete: handleDeleteClick
	});
};

form.addEventListener("submit", async (event) => {
	event.preventDefault();

	const formData = {
		nama: namaInput.value.trim(),
		usia: Number(usiaInput.value),
		posisi: posisiInput.value,
		kaki: kakiInput.value,
		rating: Number(ratingInput.value),
		harga: Number(hargaInput.value)
	};

	const { isValid, errors } = validateInput(formData);
	renderErrors(errors);

	if (!isValid) {
		setStatusMessage("Periksa kembali input yang masih salah.");
		return;
	}

	const editId = editIdInput.value;

	try {
		setStatusMessage("Menyimpan ke server...");

		if (editId) {
			const msg = await simulateSaveProcess("memperbarui");
			updateScout(Number(editId), formData);
			setStatusMessage(msg);
		} else {
			const msg = await simulateSaveProcess("menambahkan");
			addScout(formData);
			setStatusMessage(msg);
		}

		form.reset();
		editIdInput.value = "";
		refreshApp();
	} catch (error) {
		setStatusMessage(error.message);
	}
});

refreshApp();