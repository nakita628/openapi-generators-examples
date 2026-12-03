import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEventDataStoresResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStores: t.procedure
      .input(
        z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
      )
      .output(ListEventDataStoresResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
