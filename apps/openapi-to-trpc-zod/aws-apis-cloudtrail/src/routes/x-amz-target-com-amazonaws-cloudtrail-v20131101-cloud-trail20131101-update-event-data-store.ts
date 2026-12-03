import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateEventDataStoreRequestSchema,
  UpdateEventDataStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateEventDataStoreRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateEventDataStore: t.procedure
      .input(UpdateEventDataStoreRequestSchema)
      .output(UpdateEventDataStoreResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
