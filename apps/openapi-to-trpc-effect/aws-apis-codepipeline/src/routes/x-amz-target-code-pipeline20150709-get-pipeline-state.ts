import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPipelineStateInputSchema, GetPipelineStateOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetPipelineStateRouter = t.router({
  postXAmzTargetCodePipeline20150709GetPipelineState: t.procedure
    .input(Schema.toStandardSchemaV1(GetPipelineStateInputSchema))
    .output(Schema.toStandardSchemaV1(GetPipelineStateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
