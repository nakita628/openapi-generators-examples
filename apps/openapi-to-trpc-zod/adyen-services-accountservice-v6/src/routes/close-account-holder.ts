import { initTRPC, TRPCError } from '@trpc/server'
import { CloseAccountHolderRequestSchema, CloseAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const closeAccountHolderRouter = t.router({
  postCloseAccountHolder: t.procedure
    .input(CloseAccountHolderRequestSchema)
    .output(CloseAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
