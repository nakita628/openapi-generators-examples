import { initTRPC, TRPCError } from '@trpc/server'
import { StartLoggingRequestSchema, StartLoggingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartLoggingRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartLogging: t.procedure
      .input(StartLoggingRequestSchema)
      .output(StartLoggingResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
