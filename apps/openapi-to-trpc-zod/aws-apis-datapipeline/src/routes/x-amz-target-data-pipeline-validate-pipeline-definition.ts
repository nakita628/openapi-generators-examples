import { initTRPC, TRPCError } from '@trpc/server'
import {
  ValidatePipelineDefinitionInputSchema,
  ValidatePipelineDefinitionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineValidatePipelineDefinitionRouter = t.router({
  postXAmzTargetDataPipelineValidatePipelineDefinition: t.procedure
    .input(ValidatePipelineDefinitionInputSchema)
    .output(ValidatePipelineDefinitionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
