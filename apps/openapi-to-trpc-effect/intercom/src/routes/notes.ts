import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletedNoteObjectSchema, NoteSchema } from '../components'

const t = initTRPC.create()

export const notesRouter = t.router({
  getNotesNoteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ note_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotesNoteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ note_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedNoteObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
