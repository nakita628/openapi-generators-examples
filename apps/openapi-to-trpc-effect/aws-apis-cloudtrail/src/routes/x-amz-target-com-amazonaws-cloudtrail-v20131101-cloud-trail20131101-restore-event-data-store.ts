import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RestoreEventDataStoreRequestSchema,
  RestoreEventDataStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RestoreEventDataStoreRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RestoreEventDataStore:
      t.procedure
        .input(Schema.toStandardSchemaV1(RestoreEventDataStoreRequestSchema))
        .output(Schema.toStandardSchemaV1(RestoreEventDataStoreResponseSchema))
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
