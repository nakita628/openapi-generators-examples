import { initTRPC, TRPCError } from '@trpc/server'
import { DebitAccountHolderRequestSchema, DebitAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const debitAccountHolderRouter = t.router({
  postDebitAccountHolder: t.procedure
    .input(DebitAccountHolderRequestSchema)
    .output(DebitAccountHolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
