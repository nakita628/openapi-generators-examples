import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRuleVersionRequestSchema, UpdateRuleVersionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersionRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersion: t.procedure
    .input(UpdateRuleVersionRequestSchema)
    .output(UpdateRuleVersionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
