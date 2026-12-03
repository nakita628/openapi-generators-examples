import { initTRPC, TRPCError } from '@trpc/server'
import { GetPipelineDefinitionInputSchema, GetPipelineDefinitionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDataPipelineGetPipelineDefinitionRouter = t.router({
  postXAmzTargetDataPipelineGetPipelineDefinition: t.procedure
    .input(GetPipelineDefinitionInputSchema)
    .output(GetPipelineDefinitionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
