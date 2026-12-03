import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListEventDataStoresResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStores: t.procedure
      .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
      .output(ListEventDataStoresResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
