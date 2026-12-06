export const simulateSaveProcess = (actionName) => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (Math.random() < 0.15) {
				reject(new Error(`Koneksi terputus saat ${actionName} data. Silakan coba lagi.`));
				return;
			}

			resolve(`Berhasil ${actionName} data pemain.`);
		}, 600);
	});
};