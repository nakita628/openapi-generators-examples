import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListChannelsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannelsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListChannels: t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            MaxResults: Schema.optionalKey(Schema.String),
            NextToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(ListChannelsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
