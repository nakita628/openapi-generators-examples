import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeManagedRuleGroupRequestSchema,
  DescribeManagedRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DescribeManagedRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20190729DescribeManagedRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeManagedRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeManagedRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
