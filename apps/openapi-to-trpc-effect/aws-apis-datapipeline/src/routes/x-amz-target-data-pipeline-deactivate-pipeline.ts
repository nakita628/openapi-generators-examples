import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeactivatePipelineInputSchema, DeactivatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineDeactivatePipelineRouter = t.router({
  postXAmzTargetDataPipelineDeactivatePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(DeactivatePipelineInputSchema))
    .output(Schema.toStandardSchemaV1(DeactivatePipelineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
