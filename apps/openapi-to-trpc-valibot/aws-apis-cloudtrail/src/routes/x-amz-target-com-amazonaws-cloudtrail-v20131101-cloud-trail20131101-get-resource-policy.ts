import { initTRPC, TRPCError } from '@trpc/server'
import { GetResourcePolicyRequestSchema, GetResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicyRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicy: t.procedure
      .input(GetResourcePolicyRequestSchema)
      .output(GetResourcePolicyResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
