import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicyRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutResourcePolicy: t.procedure
      .input(Schema.toStandardSchemaV1(PutResourcePolicyRequestSchema))
      .output(Schema.toStandardSchemaV1(PutResourcePolicyResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
