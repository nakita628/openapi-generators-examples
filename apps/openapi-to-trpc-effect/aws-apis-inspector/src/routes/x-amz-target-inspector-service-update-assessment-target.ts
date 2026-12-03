import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAssessmentTargetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceUpdateAssessmentTargetRouter = t.router({
  postXAmzTargetInspectorServiceUpdateAssessmentTarget: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAssessmentTargetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
