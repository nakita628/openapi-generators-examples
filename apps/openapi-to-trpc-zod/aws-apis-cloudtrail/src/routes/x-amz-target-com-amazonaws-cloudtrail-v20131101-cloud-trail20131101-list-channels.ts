import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannelsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannels: t.procedure
      .input(
        z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
      )
      .output(ListChannelsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
