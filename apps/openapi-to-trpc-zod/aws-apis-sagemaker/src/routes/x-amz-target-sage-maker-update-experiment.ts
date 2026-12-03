import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateExperimentRequestSchema, UpdateExperimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateExperimentRouter = t.router({
  postXAmzTargetSageMakerUpdateExperiment: t.procedure
    .input(UpdateExperimentRequestSchema)
    .output(UpdateExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
