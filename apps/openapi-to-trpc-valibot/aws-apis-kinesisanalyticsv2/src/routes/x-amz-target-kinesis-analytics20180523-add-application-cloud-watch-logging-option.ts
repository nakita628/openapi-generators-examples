import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddApplicationCloudWatchLoggingOptionRequestSchema,
  AddApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOption: t.procedure
      .input(AddApplicationCloudWatchLoggingOptionRequestSchema)
      .output(AddApplicationCloudWatchLoggingOptionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
