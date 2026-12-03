import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePolicyRequestSchema, CreatePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreatePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreatePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
