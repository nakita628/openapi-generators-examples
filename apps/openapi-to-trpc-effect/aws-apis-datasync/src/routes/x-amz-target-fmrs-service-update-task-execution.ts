import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTaskExecutionRequestSchema, UpdateTaskExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceUpdateTaskExecutionRouter = t.router({
  postXAmzTargetFmrsServiceUpdateTaskExecution: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTaskExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTaskExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
