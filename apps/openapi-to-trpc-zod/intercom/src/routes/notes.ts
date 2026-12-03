import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletedNoteObjectSchema, NoteSchema } from '../components'

const t = initTRPC.create()

export const notesRouter = t.router({
  getNotesNoteId: t.procedure
    .input(z.object({ note_id: z.string() }))
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotesNoteId: t.procedure
    .input(z.object({ note_id: z.string() }))
    .output(DeletedNoteObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
