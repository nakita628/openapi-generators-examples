import { initTRPC, TRPCError } from '@trpc/server'
import { StartPersonTrackingRequestSchema, StartPersonTrackingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceStartPersonTrackingRouter = t.router({
  postXAmzTargetRekognitionServiceStartPersonTracking: t.procedure
    .input(StartPersonTrackingRequestSchema)
    .output(StartPersonTrackingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
