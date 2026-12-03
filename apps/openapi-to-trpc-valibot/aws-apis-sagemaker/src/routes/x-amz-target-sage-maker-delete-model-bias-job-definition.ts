import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelBiasJobDefinitionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteModelBiasJobDefinitionRouter = t.router({
  postXAmzTargetSageMakerDeleteModelBiasJobDefinition: t.procedure
    .input(DeleteModelBiasJobDefinitionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
