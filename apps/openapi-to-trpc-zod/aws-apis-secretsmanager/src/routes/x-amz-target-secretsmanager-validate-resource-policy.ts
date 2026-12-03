import { initTRPC, TRPCError } from '@trpc/server'
import {
  ValidateResourcePolicyRequestSchema,
  ValidateResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerValidateResourcePolicyRouter = t.router({
  postXAmzTargetSecretsmanagerValidateResourcePolicy: t.procedure
    .input(ValidateResourcePolicyRequestSchema)
    .output(ValidateResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
