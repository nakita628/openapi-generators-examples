import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAssessmentTargetRequestSchema,
  CreateAssessmentTargetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceCreateAssessmentTargetRouter = t.router({
  postXAmzTargetInspectorServiceCreateAssessmentTarget: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAssessmentTargetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAssessmentTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
