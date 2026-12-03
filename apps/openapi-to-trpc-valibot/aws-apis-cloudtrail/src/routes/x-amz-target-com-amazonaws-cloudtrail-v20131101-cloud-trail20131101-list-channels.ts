import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannelsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannels: t.procedure
      .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
      .output(ListChannelsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
