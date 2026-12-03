import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAssessmentTemplateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDeleteAssessmentTemplateRouter = t.router({
  postXAmzTargetInspectorServiceDeleteAssessmentTemplate: t.procedure
    .input(DeleteAssessmentTemplateRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
