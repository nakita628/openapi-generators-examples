import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetManagedRuleSetRequestSchema, GetManagedRuleSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetManagedRuleSetRouter = t.router({
  postXAmzTargetAWSWAF20190729GetManagedRuleSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetManagedRuleSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetManagedRuleSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
