import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopTrainingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopTrainingJobRouter = t.router({
  postXAmzTargetSageMakerStopTrainingJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopTrainingJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
