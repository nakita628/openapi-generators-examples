import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePipelineDefinitionForExecutionRequestSchema,
  DescribePipelineDefinitionForExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribePipelineDefinitionForExecutionRouter = t.router({
  postXAmzTargetSageMakerDescribePipelineDefinitionForExecution: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePipelineDefinitionForExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePipelineDefinitionForExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
