import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAssessmentTargetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceUpdateAssessmentTargetRouter = t.router({
  postXAmzTargetInspectorServiceUpdateAssessmentTarget: t.procedure
    .input(UpdateAssessmentTargetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
