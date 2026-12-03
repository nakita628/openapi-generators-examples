import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartMLLabelingSetGenerationTaskRunRequestSchema,
  StartMLLabelingSetGenerationTaskRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRunRouter = t.router({
  postXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartMLLabelingSetGenerationTaskRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartMLLabelingSetGenerationTaskRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
