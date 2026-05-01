import { createContext, useState, useEffect } from "react";
import BackendUrl from "../Api/url.axios.js";

export const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
  const [note, setNote] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all notes
  const getNotes = async () => {
    setLoading(true);
    try {
      const response = await BackendUrl.get("/allNotes");
      setNote(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getNotes();
  }, []);

  // Create note
  const createNote = async (newNote) => {
    const response = await BackendUrl.post("/notes", newNote);
    setNote((prevNotes) => [response.data, ...prevNotes]);
  };

  // Update note
  const updateNote = async (id, updatedNote) => {
    const response = await BackendUrl.put(`/notes/${id}`, updatedNote);
    setNote((prevNotes) =>
      prevNotes.map((n) => (n._id === id ? response.data : n))
    );
  };

  // Delete note
  const deleteNote = async (id) => {
    await BackendUrl.delete(`/notes/${id}`);
    setNote((prevNotes) => prevNotes.filter((n) => n._id !== id));
  };

  return (
    <NoteContext.Provider value={{ note, loading, createNote, updateNote, deleteNote }}>
      {children}
    </NoteContext.Provider>
  );
};
