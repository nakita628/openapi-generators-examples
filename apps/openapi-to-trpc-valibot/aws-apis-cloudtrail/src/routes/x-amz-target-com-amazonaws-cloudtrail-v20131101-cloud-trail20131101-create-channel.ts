import { initTRPC, TRPCError } from '@trpc/server'
import { CreateChannelRequestSchema, CreateChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannelRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannel: t.procedure
      .input(CreateChannelRequestSchema)
      .output(CreateChannelResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
