import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribePipelineRequestSchema, DescribePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribePipelineRouter = t.router({
  postXAmzTargetSageMakerDescribePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePipelineRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
