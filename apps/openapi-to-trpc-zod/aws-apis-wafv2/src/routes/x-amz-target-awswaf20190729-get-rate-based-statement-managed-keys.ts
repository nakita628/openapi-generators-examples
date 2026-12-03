import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRateBasedStatementManagedKeysRequestSchema,
  GetRateBasedStatementManagedKeysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysRouter = t.router({
  postXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeys: t.procedure
    .input(GetRateBasedStatementManagedKeysRequestSchema)
    .output(GetRateBasedStatementManagedKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
