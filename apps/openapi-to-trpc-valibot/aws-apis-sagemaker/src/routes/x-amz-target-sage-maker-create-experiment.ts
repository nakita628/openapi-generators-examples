import { initTRPC, TRPCError } from '@trpc/server'
import { CreateExperimentRequestSchema, CreateExperimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateExperimentRouter = t.router({
  postXAmzTargetSageMakerCreateExperiment: t.procedure
    .input(CreateExperimentRequestSchema)
    .output(CreateExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
