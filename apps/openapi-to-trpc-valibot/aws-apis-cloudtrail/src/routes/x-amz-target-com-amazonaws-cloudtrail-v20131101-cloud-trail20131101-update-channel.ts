import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateChannelRequestSchema, UpdateChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannelRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannel: t.procedure
      .input(UpdateChannelRequestSchema)
      .output(UpdateChannelResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
