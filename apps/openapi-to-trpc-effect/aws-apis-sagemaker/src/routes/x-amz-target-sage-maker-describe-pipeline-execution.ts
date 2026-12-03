import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePipelineExecutionRequestSchema,
  DescribePipelineExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribePipelineExecutionRouter = t.router({
  postXAmzTargetSageMakerDescribePipelineExecution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePipelineExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePipelineExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
