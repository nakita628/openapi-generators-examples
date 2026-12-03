import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccountBalanceRequestSchema, GetAccountBalanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117GetAccountBalanceRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117GetAccountBalance: t.procedure
    .input(GetAccountBalanceRequestSchema)
    .output(GetAccountBalanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
