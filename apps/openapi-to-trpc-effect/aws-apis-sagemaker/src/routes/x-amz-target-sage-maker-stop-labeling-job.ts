import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopLabelingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopLabelingJobRouter = t.router({
  postXAmzTargetSageMakerStopLabelingJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopLabelingJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
