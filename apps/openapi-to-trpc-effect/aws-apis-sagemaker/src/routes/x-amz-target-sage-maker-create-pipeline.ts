import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePipelineRequestSchema, CreatePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreatePipelineRouter = t.router({
  postXAmzTargetSageMakerCreatePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePipelineRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
