import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartInferenceExperimentRequestSchema,
  StartInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerStartInferenceExperiment: t.procedure
    .input(StartInferenceExperimentRequestSchema)
    .output(StartInferenceExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
