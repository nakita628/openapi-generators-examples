import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetChannelRequestSchema, GetChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannelRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetChannel: t.procedure
      .input(Schema.toStandardSchemaV1(GetChannelRequestSchema))
      .output(Schema.toStandardSchemaV1(GetChannelResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
