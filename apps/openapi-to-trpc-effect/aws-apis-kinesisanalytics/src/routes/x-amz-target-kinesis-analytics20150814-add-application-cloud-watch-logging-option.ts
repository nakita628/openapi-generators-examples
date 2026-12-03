import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddApplicationCloudWatchLoggingOptionRequestSchema,
  AddApplicationCloudWatchLoggingOptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionRouter =
  t.router({
    postXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOption: t.procedure
      .input(Schema.toStandardSchemaV1(AddApplicationCloudWatchLoggingOptionRequestSchema))
      .output(Schema.toStandardSchemaV1(AddApplicationCloudWatchLoggingOptionResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
