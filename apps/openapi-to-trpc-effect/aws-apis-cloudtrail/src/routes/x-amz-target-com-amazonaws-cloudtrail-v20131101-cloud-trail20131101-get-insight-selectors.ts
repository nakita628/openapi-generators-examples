import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInsightSelectorsRequestSchema, GetInsightSelectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectorsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectors: t.procedure
      .input(Schema.toStandardSchemaV1(GetInsightSelectorsRequestSchema))
      .output(Schema.toStandardSchemaV1(GetInsightSelectorsResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
