import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteExperimentRequestSchema, DeleteExperimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteExperimentRouter = t.router({
  postXAmzTargetSageMakerDeleteExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
