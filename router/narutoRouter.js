const express = require("express");

const {
    addCharacter,
    getAllCharacters,
    getCharacterById,
    updateCharacter,
    deleteCharacter,
} = require("../controller/narutoController");

const router = express.Router();

router.post("/add/character", addCharacter);
router.get("/get/characters", getAllCharacters);
router.get("/get/characters/:id", getCharacterById);
router.put("/update/characters/:id", updateCharacter);
router.delete("/delete/characters/:id", deleteCharacter);

module.exports = router;