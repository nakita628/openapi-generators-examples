import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRateBasedRuleManagedKeysRequestSchema,
  GetRateBasedRuleManagedKeysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeysRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeys: t.procedure
    .input(GetRateBasedRuleManagedKeysRequestSchema)
    .output(GetRateBasedRuleManagedKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
