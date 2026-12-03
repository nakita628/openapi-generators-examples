import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTrailRequestSchema, CreateTrailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrailRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateTrail: t.procedure
      .input(CreateTrailRequestSchema)
      .output(CreateTrailResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
