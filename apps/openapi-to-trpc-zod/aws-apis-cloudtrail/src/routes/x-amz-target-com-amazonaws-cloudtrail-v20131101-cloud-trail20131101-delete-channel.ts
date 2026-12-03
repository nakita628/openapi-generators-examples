import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteChannelRequestSchema, DeleteChannelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannelRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteChannel: t.procedure
      .input(DeleteChannelRequestSchema)
      .output(DeleteChannelResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
