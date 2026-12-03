import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteInferenceExperimentRequestSchema,
  DeleteInferenceExperimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteInferenceExperimentRouter = t.router({
  postXAmzTargetSageMakerDeleteInferenceExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteInferenceExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteInferenceExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
