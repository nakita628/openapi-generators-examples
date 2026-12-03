import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateExperimentRequestSchema, CreateExperimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateExperimentRouter = t.router({
  postXAmzTargetSageMakerCreateExperiment: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExperimentRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateExperimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
