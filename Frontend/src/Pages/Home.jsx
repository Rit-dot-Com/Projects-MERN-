import React from 'react'
import { useContext } from 'react'
import { NoteContext } from '../Context/NoteContext.jsx'
import NoteCard from '../Components/NoteCard.jsx'

function Home() {
  const { note, loading } = useContext(NoteContext);
  console.log(note);
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-2xl font-bold text-gray-500 animate-pulse">Loading...</p>
      </div>
    );
  }
  if (note.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-2xl font-bold text-gray-500">No notes found.</p>
      </div>
    );
  }
  if (note.length > 0) {
    return (
      <div className="flex flex-col items-center gap-4">
        {note.map((n) => (
          <NoteCard key={n._id} note={n} />
        ))}
      </div>
    );
  }
}

export default Home
