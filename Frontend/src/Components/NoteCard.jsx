import React, { useContext, useState } from 'react'
import { NoteContext } from '../Context/NoteContext.jsx'

function NoteCard({ note }) {
  const { deleteNote, updateNote } = useContext(NoteContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: note.title,
    content: note.content,
  });
  const handleEdit = () => {
    updateNote(note._id, editData);
    setIsEditing(false);
  }
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 w-full max-w-md mx-auto text-black">
      {isEditing ? (
        <div>
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            className="w-full p-2 mb-2 border rounded"
          />
          <textarea
            value={editData.content}
            onChange={(e) => setEditData({ ...editData, content: e.target.value })}
            className="w-full p-2 mb-2 border rounded"
          />
          <button onClick={() => setIsEditing(false)} className="mr-2 px-4 py-2 bg-gray-300 rounded">Cancel</button>
          <button onClick={handleEdit} className="px-4 py-2 bg-blue-500 text-white rounded">Save</button>
        </div>
      ) : (
        <div>
          <h3 className="text-xl font-bold mb-2">{note.title}</h3>
          <p className="mb-4">{note.content}</p>
          <button onClick={() => setIsEditing(true)} className="mr-2 px-4 py-2 bg-yellow-500 text-white rounded">Edit</button>
          <button onClick={() => deleteNote(note._id)} className="px-4 py-2 bg-red-500 text-white rounded">Delete</button>
        </div>
      )}
    </div>
  )
}

export default NoteCard
