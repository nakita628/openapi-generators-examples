import { initTRPC, TRPCError } from '@trpc/server'
import { StoredValueVoidRequestSchema, StoredValueVoidResponseSchema } from '../components'

const t = initTRPC.create()

export const voidTransactionRouter = t.router({
  postVoidTransaction: t.procedure
    .input(StoredValueVoidRequestSchema)
    .output(StoredValueVoidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
