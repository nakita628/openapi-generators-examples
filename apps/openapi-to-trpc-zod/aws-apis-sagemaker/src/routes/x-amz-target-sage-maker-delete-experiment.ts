import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteExperimentRequestSchema, DeleteExperimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteExperimentRouter = t.router({
  postXAmzTargetSageMakerDeleteExperiment: t.procedure
    .input(DeleteExperimentRequestSchema)
    .output(DeleteExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
