import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListAvailableManagedRuleGroupVersionsRequestSchema,
  ListAvailableManagedRuleGroupVersionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersions: t.procedure
    .input(Schema.toStandardSchemaV1(ListAvailableManagedRuleGroupVersionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAvailableManagedRuleGroupVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
