const API_URL = "https://dattebayo-api.onrender.com";

const fetchFromApi = async (path) => {
    const response = await fetch(`${API_URL}${path}`);

    if (!response.ok) {
        throw new Error(
            `Naruto API request failed with status ${response.status}`
        );
    }

    return response.json();
};

const mapCharacter = (character) => ({
    characterId: character.id,
    name: character.name,
    images: character.images || [],
    jutsu: character.jutsu || [],
    natureType: character.natureType || []
});

const getCharacterByName = async (characterName) => {
    const data = await fetchFromApi("/characters");

    const characters = data.characters;

    const character = characters.find(
        (item) =>
            item.name &&
            characterName &&
            item.name.toLowerCase() ===
            characterName.toLowerCase()
    );

    if (!character) {
        throw new Error("Character not found");
    }

    return mapCharacter(character);
};
const getCharacterList = async () => {
    const data = await fetchFromApi("/characters");

    let characters = [];

    if (Array.isArray(data)) {
        characters = data;
    } else if (data.characters) {
        characters = data.characters;
    }

    return characters.map(mapCharacter);
};

module.exports = {
    getCharacterByName,
    getCharacterList,
};