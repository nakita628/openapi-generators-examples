import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateExperimentRequestSchema, UpdateExperimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateExperimentRouter = t.router({
  postXAmzTargetSageMakerUpdateExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
