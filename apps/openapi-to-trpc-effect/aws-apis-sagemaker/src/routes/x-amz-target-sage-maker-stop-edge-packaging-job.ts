import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopEdgePackagingJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopEdgePackagingJobRouter = t.router({
  postXAmzTargetSageMakerStopEdgePackagingJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopEdgePackagingJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
