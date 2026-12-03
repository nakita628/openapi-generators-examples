import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOption: t.procedure
      .input(DeleteApplicationCloudWatchLoggingOptionRequestSchema)
      .output(DeleteApplicationCloudWatchLoggingOptionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
