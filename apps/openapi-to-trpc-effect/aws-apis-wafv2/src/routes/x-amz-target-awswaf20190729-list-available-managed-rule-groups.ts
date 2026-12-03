import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListAvailableManagedRuleGroupsRequestSchema,
  ListAvailableManagedRuleGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroups: t.procedure
    .input(Schema.toStandardSchemaV1(ListAvailableManagedRuleGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAvailableManagedRuleGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
