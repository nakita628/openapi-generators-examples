import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListActivatedRulesInRuleGroupRequestSchema,
  ListActivatedRulesInRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroupRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListActivatedRulesInRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(ListActivatedRulesInRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(ListActivatedRulesInRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
