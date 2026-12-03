import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateChannelRequestSchema, CreateChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannelRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannel: t.procedure
      .input(Schema.toStandardSchemaV1(CreateChannelRequestSchema))
      .output(Schema.toStandardSchemaV1(CreateChannelResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
