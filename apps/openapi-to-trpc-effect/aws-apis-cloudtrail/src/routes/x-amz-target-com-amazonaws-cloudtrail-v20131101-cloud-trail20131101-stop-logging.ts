import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopLoggingRequestSchema, StopLoggingResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLoggingRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StopLogging: t.procedure
      .input(Schema.toStandardSchemaV1(StopLoggingRequestSchema))
      .output(Schema.toStandardSchemaV1(StopLoggingResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
