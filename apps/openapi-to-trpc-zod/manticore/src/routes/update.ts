import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDocumentRequestSchema, UpdateResponseSchema } from '../components'

const t = initTRPC.create()

export const updateRouter = t.router({
  postUpdate: t.procedure
    .input(UpdateDocumentRequestSchema)
    .output(UpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
