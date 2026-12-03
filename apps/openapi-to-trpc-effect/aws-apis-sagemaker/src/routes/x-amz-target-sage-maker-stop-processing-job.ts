import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopProcessingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopProcessingJobRouter = t.router({
  postXAmzTargetSageMakerStopProcessingJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopProcessingJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
