import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128PutResourcePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128PutResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutResourcePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
