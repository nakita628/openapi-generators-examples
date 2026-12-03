import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopPipelineExecutionRequestSchema,
  StopPipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopPipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerStopPipelineExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StopPipelineExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StopPipelineExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
