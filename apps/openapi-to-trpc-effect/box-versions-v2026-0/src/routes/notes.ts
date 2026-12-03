import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotesConvertRequestBodySchema, NotesConvertResponseSchema } from '../components'

const t = initTRPC.create()

export const notesRouter = t.router({
  postNotesConvert: t.procedure
    .input(Schema.toStandardSchemaV1(NotesConvertRequestBodySchema))
    .output(Schema.toStandardSchemaV1(NotesConvertResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
