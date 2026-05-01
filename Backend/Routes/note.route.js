const express = require('express');
const {CreateNote,getAllNotes,getNoteById,updateNote,deleteNote } = require('../Controllers/note.controller');
const router = express.Router();


router.post('/notes', CreateNote);
router.get('/allNotes', getAllNotes);
router.get('/notes/:id', getNoteById);
router.put('/notes/:id', updateNote);
router.delete('/notes/:id', deleteNote);
module.exports = router;