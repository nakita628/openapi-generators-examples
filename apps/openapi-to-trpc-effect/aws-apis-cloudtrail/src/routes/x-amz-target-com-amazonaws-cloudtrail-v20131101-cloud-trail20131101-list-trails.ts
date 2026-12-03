import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTrailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrails: t.procedure
      .input(
        Schema.toStandardSchemaV1(Schema.Struct({ NextToken: Schema.optionalKey(Schema.String) })),
      )
      .output(Schema.toStandardSchemaV1(ListTrailsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
