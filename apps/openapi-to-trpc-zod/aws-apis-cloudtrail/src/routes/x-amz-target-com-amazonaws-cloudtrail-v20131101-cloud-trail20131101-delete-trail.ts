import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTrailRequestSchema, DeleteTrailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrailRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteTrail: t.procedure
      .input(DeleteTrailRequestSchema)
      .output(DeleteTrailResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
