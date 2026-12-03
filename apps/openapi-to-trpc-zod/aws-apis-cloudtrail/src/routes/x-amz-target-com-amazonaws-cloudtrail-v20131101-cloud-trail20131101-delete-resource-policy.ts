import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicyRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DeleteResourcePolicy: t.procedure
      .input(DeleteResourcePolicyRequestSchema)
      .output(DeleteResourcePolicyResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
