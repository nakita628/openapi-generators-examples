import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDocumentRequestSchema, DeleteResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteRouter = t.router({
  postDelete: t.procedure
    .input(DeleteDocumentRequestSchema)
    .output(DeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
