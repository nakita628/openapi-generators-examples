import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSignatoriesRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteSignatoriesRouter = t.router({
  postDeleteSignatories: t.procedure
    .input(DeleteSignatoriesRequestSchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
