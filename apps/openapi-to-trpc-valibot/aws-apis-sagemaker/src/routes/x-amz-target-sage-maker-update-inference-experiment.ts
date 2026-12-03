import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateInferenceExperimentRequestSchema,
  UpdateInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerUpdateInferenceExperiment: t.procedure
    .input(UpdateInferenceExperimentRequestSchema)
    .output(UpdateInferenceExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
