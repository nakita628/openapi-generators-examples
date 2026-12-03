import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicyRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicy: t.procedure
      .input(PutResourcePolicyRequestSchema)
      .output(PutResourcePolicyResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
