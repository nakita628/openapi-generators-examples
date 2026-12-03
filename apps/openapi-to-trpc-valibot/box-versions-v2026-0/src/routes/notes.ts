import { initTRPC, TRPCError } from '@trpc/server'
import { NotesConvertRequestBodySchema, NotesConvertResponseSchema } from '../components'

const t = initTRPC.create()

export const notesRouter = t.router({
  postNotesConvert: t.procedure
    .input(NotesConvertRequestBodySchema)
    .output(NotesConvertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
