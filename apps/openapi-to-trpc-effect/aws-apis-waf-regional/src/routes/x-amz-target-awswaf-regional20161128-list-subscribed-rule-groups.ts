import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListSubscribedRuleGroupsRequestSchema,
  ListSubscribedRuleGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListSubscribedRuleGroups: t.procedure
    .input(Schema.toStandardSchemaV1(ListSubscribedRuleGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListSubscribedRuleGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
