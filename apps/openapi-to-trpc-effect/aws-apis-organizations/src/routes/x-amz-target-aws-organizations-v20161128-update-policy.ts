import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdatePolicyRequestSchema, UpdatePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128UpdatePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128UpdatePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdatePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
