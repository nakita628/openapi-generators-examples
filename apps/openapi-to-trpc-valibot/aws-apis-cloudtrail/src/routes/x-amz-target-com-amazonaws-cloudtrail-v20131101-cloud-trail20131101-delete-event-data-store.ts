import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEventDataStoreRequestSchema,
  DeleteEventDataStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteEventDataStoreRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteEventDataStore: t.procedure
      .input(DeleteEventDataStoreRequestSchema)
      .output(DeleteEventDataStoreResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
