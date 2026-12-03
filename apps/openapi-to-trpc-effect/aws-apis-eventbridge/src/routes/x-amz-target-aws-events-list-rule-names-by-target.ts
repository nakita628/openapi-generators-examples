import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListRuleNamesByTargetRequestSchema,
  ListRuleNamesByTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListRuleNamesByTargetRouter = t.router({
  postXAmzTargetAWSEventsListRuleNamesByTarget: t.procedure
    .input(Schema.toStandardSchemaV1(ListRuleNamesByTargetRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRuleNamesByTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
