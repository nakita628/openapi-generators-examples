import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResourcePolicyRequestSchema, GetResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicyRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetResourcePolicy: t.procedure
      .input(Schema.toStandardSchemaV1(GetResourcePolicyRequestSchema))
      .output(Schema.toStandardSchemaV1(GetResourcePolicyResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
