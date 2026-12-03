import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartPipelineExecutionRequestSchema,
  StartPipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartPipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerStartPipelineExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartPipelineExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartPipelineExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
