import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartTaskExecutionRequestSchema, StartTaskExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceStartTaskExecutionRouter = t.router({
  postXAmzTargetFmrsServiceStartTaskExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartTaskExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTaskExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
