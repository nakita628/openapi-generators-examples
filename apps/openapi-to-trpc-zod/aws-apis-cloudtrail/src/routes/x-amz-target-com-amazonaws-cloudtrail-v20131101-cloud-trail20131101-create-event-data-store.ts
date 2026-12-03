import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateEventDataStoreRequestSchema,
  CreateEventDataStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStoreRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStore: t.procedure
      .input(CreateEventDataStoreRequestSchema)
      .output(CreateEventDataStoreResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
