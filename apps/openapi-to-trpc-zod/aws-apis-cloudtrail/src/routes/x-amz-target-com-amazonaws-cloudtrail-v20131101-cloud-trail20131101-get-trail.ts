import { initTRPC, TRPCError } from '@trpc/server'
import { GetTrailRequestSchema, GetTrailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailRouter = t.router({
  postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrail: t.procedure
    .input(GetTrailRequestSchema)
    .output(GetTrailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
