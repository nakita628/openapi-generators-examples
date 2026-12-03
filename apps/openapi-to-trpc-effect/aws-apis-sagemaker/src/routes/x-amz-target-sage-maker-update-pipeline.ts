import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePipelineRequestSchema, UpdatePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdatePipelineRouter = t.router({
  postXAmzTargetSageMakerUpdatePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePipelineRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
