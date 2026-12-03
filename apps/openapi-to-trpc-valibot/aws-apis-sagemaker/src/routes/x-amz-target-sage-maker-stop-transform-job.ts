import { initTRPC, TRPCError } from '@trpc/server'
import { StopTransformJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopTransformJobRouter = t.router({
  postXAmzTargetSageMakerStopTransformJob: t.procedure
    .input(StopTransformJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
