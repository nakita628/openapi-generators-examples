import { initTRPC, TRPCError } from '@trpc/server'
import { PutInsightSelectorsRequestSchema, PutInsightSelectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutInsightSelectorsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutInsightSelectors: t.procedure
      .input(PutInsightSelectorsRequestSchema)
      .output(PutInsightSelectorsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
