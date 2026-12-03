import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePipelineExecutionRequestSchema,
  UpdatePipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdatePipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerUpdatePipelineExecution: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePipelineExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePipelineExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
