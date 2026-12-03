import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePolicyRequestSchema, CreatePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128CreatePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128CreatePolicy: t.procedure
    .input(CreatePolicyRequestSchema)
    .output(CreatePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
