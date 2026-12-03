import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAssessmentRunRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDeleteAssessmentRunRouter = t.router({
  postXAmzTargetInspectorServiceDeleteAssessmentRun: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAssessmentRunRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
