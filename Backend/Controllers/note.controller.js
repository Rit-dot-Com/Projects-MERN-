const Note=require('../models/note.model');
const CreateNote = async (req, res) => {
    try{
        const {title,content}=req.body;
        if(!title || !content){
            return res.status(400).json({message:"Title and content are required"});
        }
           const newPost=new Note({
            title,
            content,
            });
            await newPost.save();
            res.status(201).json(newPost);
    } catch (error) {
        res.status(500).json({message:"Error creating note", error});
    }
}

const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({message:"Error fetching notes", error});
    }
}

const getNoteById = async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findById(id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({message:"Error fetching note", error});
    }
}
 const updateNote=async(req,res)=>{
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        if(!title || !content){
            return res.status(400).json({message:"Title and content are required"});
        }
        const note = await Note.findByIdAndUpdate(id,{title,content},{new:true});
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({message:"Error updating note", error});
    }
}

const deleteNote=async(req,res)=>{
    try {
        const { id } = req.params;
        const note = await Note.findByIdAndDelete(id);
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({message:"Error deleting note", error});
    }
}

module.exports = {
    CreateNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote,
};