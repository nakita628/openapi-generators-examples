import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartInferenceExperimentRequestSchema,
  StartInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStartInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerStartInferenceExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(StartInferenceExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(StartInferenceExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
