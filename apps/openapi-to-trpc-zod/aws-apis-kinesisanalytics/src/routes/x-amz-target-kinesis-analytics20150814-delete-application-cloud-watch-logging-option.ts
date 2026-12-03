import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOption: t.procedure
      .input(DeleteApplicationCloudWatchLoggingOptionRequestSchema)
      .output(DeleteApplicationCloudWatchLoggingOptionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
