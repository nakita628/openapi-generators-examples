import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTrainingJobRequestSchema, CreateTrainingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateTrainingJobRouter = t.router({
  postXAmzTargetSageMakerCreateTrainingJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTrainingJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTrainingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
