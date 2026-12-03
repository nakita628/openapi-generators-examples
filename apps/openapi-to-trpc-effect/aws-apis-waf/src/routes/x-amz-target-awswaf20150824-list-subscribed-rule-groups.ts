import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListSubscribedRuleGroupsRequestSchema,
  ListSubscribedRuleGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListSubscribedRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListSubscribedRuleGroups: t.procedure
    .input(Schema.toStandardSchemaV1(ListSubscribedRuleGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListSubscribedRuleGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
