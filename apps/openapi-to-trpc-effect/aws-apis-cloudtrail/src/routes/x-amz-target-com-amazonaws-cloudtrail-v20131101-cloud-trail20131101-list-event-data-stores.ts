import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEventDataStoresResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStoresRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListEventDataStores: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            MaxResults: Schema.optionalKey(Schema.String),
            NextToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListEventDataStoresResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
