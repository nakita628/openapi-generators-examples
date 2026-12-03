import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAssessmentTemplateRequestSchema,
  CreateAssessmentTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceCreateAssessmentTemplateRouter = t.router({
  postXAmzTargetInspectorServiceCreateAssessmentTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAssessmentTemplateRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAssessmentTemplateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
