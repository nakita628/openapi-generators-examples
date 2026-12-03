import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ValidatePipelineDefinitionInputSchema,
  ValidatePipelineDefinitionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineValidatePipelineDefinitionRouter = t.router({
  postXAmzTargetDataPipelineValidatePipelineDefinition: t.procedure
    .input(Schema.toStandardSchemaV1(ValidatePipelineDefinitionInputSchema))
    .output(Schema.toStandardSchemaV1(ValidatePipelineDefinitionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
