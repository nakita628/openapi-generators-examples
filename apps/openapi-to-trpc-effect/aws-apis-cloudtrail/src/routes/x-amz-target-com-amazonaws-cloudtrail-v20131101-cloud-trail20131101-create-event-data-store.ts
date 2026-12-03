import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEventDataStoreRequestSchema,
  CreateEventDataStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStoreRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateEventDataStore: t.procedure
      .input(Schema.toStandardSchemaV1(CreateEventDataStoreRequestSchema))
      .output(Schema.toStandardSchemaV1(CreateEventDataStoreResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
