import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopTransformJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopTransformJobRouter = t.router({
  postXAmzTargetSageMakerStopTransformJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopTransformJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
