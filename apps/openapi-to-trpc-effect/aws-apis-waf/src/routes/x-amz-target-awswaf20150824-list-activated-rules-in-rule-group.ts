import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListActivatedRulesInRuleGroupRequestSchema,
  ListActivatedRulesInRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(ListActivatedRulesInRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(ListActivatedRulesInRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
