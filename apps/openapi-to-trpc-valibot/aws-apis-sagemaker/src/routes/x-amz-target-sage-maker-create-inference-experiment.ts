import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateInferenceExperimentRequestSchema,
  CreateInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerCreateInferenceExperiment: t.procedure
    .input(CreateInferenceExperimentRequestSchema)
    .output(CreateInferenceExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
