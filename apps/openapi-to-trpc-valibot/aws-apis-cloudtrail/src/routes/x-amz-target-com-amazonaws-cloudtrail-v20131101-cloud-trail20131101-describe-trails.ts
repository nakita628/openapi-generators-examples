import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTrailsRequestSchema, DescribeTrailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrailsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrails: t.procedure
      .input(DescribeTrailsRequestSchema)
      .output(DescribeTrailsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
