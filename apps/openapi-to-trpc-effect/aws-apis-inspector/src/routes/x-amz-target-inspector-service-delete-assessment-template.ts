import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAssessmentTemplateRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDeleteAssessmentTemplateRouter = t.router({
  postXAmzTargetInspectorServiceDeleteAssessmentTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAssessmentTemplateRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
