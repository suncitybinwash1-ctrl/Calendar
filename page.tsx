'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [bookings, setBookings] = useState([])

  async function fetchBookings() {
    const { data } = await supabase.from('bookings').select('*').order('datetime')
    setBookings(data || [])
  }

  async function markComplete(id: string) {
    await supabase.from('bookings').update({ completed: true }).eq('id', id)
    fetchBookings()
  }

  useEffect(() => {
    fetchBookings()
  }, [])

  return (
    <div style={{ padding: 20 }}>
      <h1>Bin Washing Bookings</h1>

      {bookings.map((b: any) => (
        <div key={b.id} style={{ border: '1px solid #ccc', margin: 10, padding: 10 }}>
          <p><b>Address:</b> {b.address}</p>
          <p><b>Time:</b> {new Date(b.datetime).toLocaleString()}</p>
          <p><b>Notes:</b> {b.notes}</p>

          {!b.completed && (
            <button onClick={() => markComplete(b.id)}>Mark Complete</button>
          )}
        </div>
      ))}
    </div>
  )
}
