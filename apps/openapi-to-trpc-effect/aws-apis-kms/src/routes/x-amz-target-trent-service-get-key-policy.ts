import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetKeyPolicyRequestSchema, GetKeyPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGetKeyPolicyRouter = t.router({
  postXAmzTargetTrentServiceGetKeyPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetKeyPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetKeyPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
