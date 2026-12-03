import { initTRPC, TRPCError } from '@trpc/server'
import { GetTrailStatusRequestSchema, GetTrailStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailStatusRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetTrailStatus: t.procedure
      .input(GetTrailStatusRequestSchema)
      .output(GetTrailStatusResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
