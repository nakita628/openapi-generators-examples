import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRateBasedRuleManagedKeysRequestSchema,
  GetRateBasedRuleManagedKeysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeysRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetRateBasedRuleManagedKeys: t.procedure
    .input(Schema.toStandardSchemaV1(GetRateBasedRuleManagedKeysRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRateBasedRuleManagedKeysResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
