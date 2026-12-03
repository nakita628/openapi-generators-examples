import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ValidateResourcePolicyRequestSchema,
  ValidateResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerValidateResourcePolicyRouter = t.router({
  postXAmzTargetSecretsmanagerValidateResourcePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateResourcePolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(ValidateResourcePolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
