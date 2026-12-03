import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRuleRequestSchema, CreateRuleResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateRuleRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateRule: t.procedure
    .input(CreateRuleRequestSchema)
    .output(CreateRuleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
