import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelTaskExecutionRequestSchema, CancelTaskExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceCancelTaskExecutionRouter = t.router({
  postXAmzTargetFmrsServiceCancelTaskExecution: t.procedure
    .input(Schema.toStandardSchemaV1(CancelTaskExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelTaskExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
