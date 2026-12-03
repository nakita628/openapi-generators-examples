import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRateBasedRuleManagedKeysRequestSchema,
  GetRateBasedRuleManagedKeysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeys: t.procedure
    .input(GetRateBasedRuleManagedKeysRequestSchema)
    .output(GetRateBasedRuleManagedKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
