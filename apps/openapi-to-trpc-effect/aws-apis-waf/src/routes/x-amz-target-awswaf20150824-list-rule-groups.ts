import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRuleGroupsRequestSchema, ListRuleGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListRuleGroups: t.procedure
    .input(Schema.toStandardSchemaV1(ListRuleGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRuleGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
