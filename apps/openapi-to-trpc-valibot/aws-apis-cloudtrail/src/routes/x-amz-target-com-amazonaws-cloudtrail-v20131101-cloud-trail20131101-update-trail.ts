import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTrailRequestSchema, UpdateTrailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateTrailRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateTrail: t.procedure
      .input(UpdateTrailRequestSchema)
      .output(UpdateTrailResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
