import { initTRPC, TRPCError } from '@trpc/server'
import { StopLoggingRequestSchema, StopLoggingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLoggingRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLogging: t.procedure
      .input(StopLoggingRequestSchema)
      .output(StopLoggingResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
