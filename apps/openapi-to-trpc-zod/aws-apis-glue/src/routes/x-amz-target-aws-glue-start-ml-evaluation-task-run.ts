import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartMLEvaluationTaskRunRequestSchema,
  StartMLEvaluationTaskRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartMLEvaluationTaskRunRouter = t.router({
  postXAmzTargetAWSGlueStartMLEvaluationTaskRun: t.procedure
    .input(StartMLEvaluationTaskRunRequestSchema)
    .output(StartMLEvaluationTaskRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
