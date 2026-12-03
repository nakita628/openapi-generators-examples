import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteEventDataStoreRequestSchema,
  DeleteEventDataStoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteEventDataStoreRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteEventDataStore: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteEventDataStoreRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteEventDataStoreResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
