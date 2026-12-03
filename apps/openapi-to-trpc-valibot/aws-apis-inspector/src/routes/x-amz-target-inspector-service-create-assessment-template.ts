import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAssessmentTemplateRequestSchema,
  CreateAssessmentTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceCreateAssessmentTemplateRouter = t.router({
  postXAmzTargetInspectorServiceCreateAssessmentTemplate: t.procedure
    .input(CreateAssessmentTemplateRequestSchema)
    .output(CreateAssessmentTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
