import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAssessmentTargetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDeleteAssessmentTargetRouter = t.router({
  postXAmzTargetInspectorServiceDeleteAssessmentTarget: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAssessmentTargetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
