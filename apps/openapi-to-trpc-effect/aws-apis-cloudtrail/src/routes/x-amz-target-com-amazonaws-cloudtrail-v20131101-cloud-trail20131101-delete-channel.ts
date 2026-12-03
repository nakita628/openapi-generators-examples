import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteChannelRequestSchema, DeleteChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannelRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannel: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteChannelRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteChannelResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
