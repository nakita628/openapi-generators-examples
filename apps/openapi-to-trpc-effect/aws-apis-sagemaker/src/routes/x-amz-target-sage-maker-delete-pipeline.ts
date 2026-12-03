import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePipelineRequestSchema, DeletePipelineResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeletePipelineRouter = t.router({
  postXAmzTargetSageMakerDeletePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePipelineRequestSchema))
    .output(Schema.toStandardSchemaV1(DeletePipelineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
