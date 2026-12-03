import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePipelineInputSchema, CreatePipelineOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineCreatePipelineRouter = t.router({
  postXAmzTargetDataPipelineCreatePipeline: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePipelineInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePipelineOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
