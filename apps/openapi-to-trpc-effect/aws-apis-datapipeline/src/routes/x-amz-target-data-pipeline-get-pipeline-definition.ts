import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPipelineDefinitionInputSchema, GetPipelineDefinitionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineGetPipelineDefinitionRouter = t.router({
  postXAmzTargetDataPipelineGetPipelineDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(GetPipelineDefinitionInputSchema))
    .output(Schema.toStandardSchemaV1(GetPipelineDefinitionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
