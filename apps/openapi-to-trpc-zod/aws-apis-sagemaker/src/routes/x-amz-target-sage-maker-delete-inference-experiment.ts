import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteInferenceExperimentRequestSchema,
  DeleteInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerDeleteInferenceExperiment: t.procedure
    .input(DeleteInferenceExperimentRequestSchema)
    .output(DeleteInferenceExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
