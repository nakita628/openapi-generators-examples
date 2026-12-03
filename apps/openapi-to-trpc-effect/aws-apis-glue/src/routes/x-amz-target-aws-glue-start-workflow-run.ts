import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartWorkflowRunRequestSchema, StartWorkflowRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartWorkflowRunRouter = t.router({
  postXAmzTargetAWSGlueStartWorkflowRun: t.procedure
    .input(Schema.toStandardSchemaV1(StartWorkflowRunRequestSchema))
    .output(Schema.toStandardSchemaV1(StartWorkflowRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
