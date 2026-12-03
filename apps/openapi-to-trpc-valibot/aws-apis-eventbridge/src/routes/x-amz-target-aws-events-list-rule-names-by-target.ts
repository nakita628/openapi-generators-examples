import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListRuleNamesByTargetRequestSchema,
  ListRuleNamesByTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListRuleNamesByTargetRouter = t.router({
  postXAmzTargetAWSEventsListRuleNamesByTarget: t.procedure
    .input(ListRuleNamesByTargetRequestSchema)
    .output(ListRuleNamesByTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
