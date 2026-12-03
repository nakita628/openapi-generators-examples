import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartMLEvaluationTaskRunRequestSchema,
  StartMLEvaluationTaskRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartMLEvaluationTaskRunRouter = t.router({
  postXAmzTargetAWSGlueStartMLEvaluationTaskRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartMLEvaluationTaskRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartMLEvaluationTaskRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
