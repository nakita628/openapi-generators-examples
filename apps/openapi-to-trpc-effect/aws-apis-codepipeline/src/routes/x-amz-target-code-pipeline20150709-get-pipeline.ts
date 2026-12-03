import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPipelineInputSchema, GetPipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetPipelineRouter = t.router({
  postXAmzTargetCodePipeline20150709GetPipeline: t.procedure
    .input(Schema.toStandardSchemaV1(GetPipelineInputSchema))
    .output(Schema.toStandardSchemaV1(GetPipelineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
