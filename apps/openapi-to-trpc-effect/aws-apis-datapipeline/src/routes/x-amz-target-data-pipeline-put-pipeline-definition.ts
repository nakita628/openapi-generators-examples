import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutPipelineDefinitionInputSchema, PutPipelineDefinitionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelinePutPipelineDefinitionRouter = t.router({
  postXAmzTargetDataPipelinePutPipelineDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(PutPipelineDefinitionInputSchema))
    .output(Schema.toStandardSchemaV1(PutPipelineDefinitionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
