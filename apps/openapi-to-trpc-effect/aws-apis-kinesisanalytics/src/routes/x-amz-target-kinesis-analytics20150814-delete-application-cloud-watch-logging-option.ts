import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApplicationCloudWatchLoggingOptionRequestSchema,
  DeleteApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOption: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteApplicationCloudWatchLoggingOptionRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteApplicationCloudWatchLoggingOptionResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
