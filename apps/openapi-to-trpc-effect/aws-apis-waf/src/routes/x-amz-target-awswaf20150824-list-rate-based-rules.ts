import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRateBasedRulesRequestSchema, ListRateBasedRulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListRateBasedRulesRouter = t.router({
  postXAmzTargetAWSWAF20150824ListRateBasedRules: t.procedure
    .input(Schema.toStandardSchemaV1(ListRateBasedRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRateBasedRulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
