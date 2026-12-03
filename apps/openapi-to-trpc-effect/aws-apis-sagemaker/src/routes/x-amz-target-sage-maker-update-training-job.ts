import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateTrainingJobRequestSchema, UpdateTrainingJobResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateTrainingJobRouter = t.router({
  postXAmzTargetSageMakerUpdateTrainingJob: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTrainingJobRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTrainingJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
