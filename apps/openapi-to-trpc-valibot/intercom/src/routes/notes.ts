import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletedNoteObjectSchema, NoteSchema } from '../components'

const t = initTRPC.create()

export const notesRouter = t.router({
  getNotesNoteId: t.procedure
    .input(v.object({ note_id: v.string() }))
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotesNoteId: t.procedure
    .input(v.object({ note_id: v.string() }))
    .output(DeletedNoteObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
