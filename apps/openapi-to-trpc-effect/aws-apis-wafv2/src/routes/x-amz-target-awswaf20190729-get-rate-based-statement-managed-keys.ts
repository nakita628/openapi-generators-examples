import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRateBasedStatementManagedKeysRequestSchema,
  GetRateBasedStatementManagedKeysResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysRouter = t.router({
  postXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeys: t.procedure
    .input(Schema.toStandardSchemaV1(GetRateBasedStatementManagedKeysRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRateBasedStatementManagedKeysResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
