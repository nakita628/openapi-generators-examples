import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActivatePipelineInputSchema, ActivatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineActivatePipelineRouter = t.router({
  postXAmzTargetDataPipelineActivatePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(ActivatePipelineInputSchema))
    .output(Schema.toStandardSchemaV1(ActivatePipelineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
