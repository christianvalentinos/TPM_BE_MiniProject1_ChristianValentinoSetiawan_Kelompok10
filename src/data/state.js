let scouts = [
    {
        id: 1,
        nama: "Florian Wirtz",
        usia: 23,
        posisi: "MF",
        kaki: "Kanan",
        rating: 90,
        harga: 100
    },
    {
        id: 2,
        nama: "Nico Paz",
        usia: 22,
        posisi: "MF",
        kaki: "Kiri",
        rating: 86,
        harga: 70
    }
]

export const getScouts = () => {
    return [...scouts];
};

export const findScoutById = (id) => {
    return scouts.find((player) => player.id === id);
};

export const addScout = (newPlayer) => {
    const playerWithId = {
        id: Date.now(),
    ...newPlayer
    };
    scouts = [...scouts, playerWithId];
    return playerWithId;
};

export const updateScout = (id, updatedData) => {
    scouts = scouts.map((player) => {
        if (player.id === id) {
            return { ...player, ...updatedData };
        }
        return player;
    });
};

export const deleteScout = (id) => {
    scouts = scouts.filter((player) => player.id !== id);
};