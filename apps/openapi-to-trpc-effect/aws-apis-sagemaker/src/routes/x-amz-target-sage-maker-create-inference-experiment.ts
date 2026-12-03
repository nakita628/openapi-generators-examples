import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInferenceExperimentRequestSchema,
  CreateInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerCreateInferenceExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInferenceExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInferenceExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
