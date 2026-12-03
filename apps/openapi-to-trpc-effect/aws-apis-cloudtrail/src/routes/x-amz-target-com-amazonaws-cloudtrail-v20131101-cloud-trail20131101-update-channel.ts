import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateChannelRequestSchema, UpdateChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannelRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannel: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateChannelRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateChannelResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
