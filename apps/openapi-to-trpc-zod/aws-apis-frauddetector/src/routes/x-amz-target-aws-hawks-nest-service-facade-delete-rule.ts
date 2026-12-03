import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRuleRequestSchema, DeleteRuleResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteRuleRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteRule: t.procedure
    .input(DeleteRuleRequestSchema)
    .output(DeleteRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
