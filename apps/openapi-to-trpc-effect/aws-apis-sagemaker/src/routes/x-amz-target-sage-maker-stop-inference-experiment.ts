import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopInferenceExperimentRequestSchema,
  StopInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerStopInferenceExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(StopInferenceExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(StopInferenceExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
