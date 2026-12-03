import { initTRPC, TRPCError } from '@trpc/server'
import { CloseAccountRequestSchema, CloseAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const closeAccountRouter = t.router({
  postCloseAccount: t.procedure
    .input(CloseAccountRequestSchema)
    .output(CloseAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
