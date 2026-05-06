import { supabase } from '../../../lib/supabase'
import { addMinutes, isWithinInterval } from 'date-fns'

export async function GET() {
  const { data } = await supabase.from('bookings').select('*')

  const now = new Date()
  const in30 = addMinutes(now, 30)

  const upcoming = data?.filter(b =>
    isWithinInterval(new Date(b.datetime), {
      start: now,
      end: in30
    })
  )

  for (const job of upcoming) {
    console.log('Reminder:', job.address)
  }

  return Response.json({ success: true })
}
