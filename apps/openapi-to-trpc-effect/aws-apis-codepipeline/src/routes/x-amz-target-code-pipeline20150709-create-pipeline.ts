import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePipelineInputSchema, CreatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709CreatePipelineRouter = t.router({
  postXAmzTargetCodePipeline20150709CreatePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePipelineInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePipelineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
