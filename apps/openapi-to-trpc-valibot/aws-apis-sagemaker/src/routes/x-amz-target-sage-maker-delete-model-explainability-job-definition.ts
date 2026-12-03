import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelExplainabilityJobDefinitionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelExplainabilityJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteModelExplainabilityJobDefinition: t.procedure
    .input(DeleteModelExplainabilityJobDefinitionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
