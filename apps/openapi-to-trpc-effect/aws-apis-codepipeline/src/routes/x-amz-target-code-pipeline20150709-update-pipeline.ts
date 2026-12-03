import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePipelineInputSchema, UpdatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709UpdatePipelineRouter = t.router({
  postXAmzTargetCodePipeline20150709UpdatePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePipelineInputSchema))
    .output(Schema.toStandardSchemaV1(UpdatePipelineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
