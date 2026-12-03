import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRateBasedRuleManagedKeysRequestSchema,
  GetRateBasedRuleManagedKeysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeys: t.procedure
    .input(Schema.toStandardSchemaV1(GetRateBasedRuleManagedKeysRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRateBasedRuleManagedKeysResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
