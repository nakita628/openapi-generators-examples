import { initTRPC, TRPCError } from '@trpc/server'
import { GetInsightSelectorsRequestSchema, GetInsightSelectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectorsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetInsightSelectors: t.procedure
      .input(GetInsightSelectorsRequestSchema)
      .output(GetInsightSelectorsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
