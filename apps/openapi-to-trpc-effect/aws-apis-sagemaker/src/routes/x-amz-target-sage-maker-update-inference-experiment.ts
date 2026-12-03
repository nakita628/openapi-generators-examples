import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateInferenceExperimentRequestSchema,
  UpdateInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerUpdateInferenceExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateInferenceExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateInferenceExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
