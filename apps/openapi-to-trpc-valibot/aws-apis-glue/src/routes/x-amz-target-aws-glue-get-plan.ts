import { initTRPC, TRPCError } from '@trpc/server'
import { GetPlanRequestSchema, GetPlanResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetPlanRouter = t.router({
  postXAmzTargetAWSGlueGetPlan: t.procedure
    .input(GetPlanRequestSchema)
    .output(GetPlanResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
