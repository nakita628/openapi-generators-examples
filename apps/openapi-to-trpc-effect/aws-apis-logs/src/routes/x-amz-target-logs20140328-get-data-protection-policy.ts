import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDataProtectionPolicyRequestSchema,
  GetDataProtectionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetDataProtectionPolicyRouter = t.router({
  postXAmzTargetLogs20140328GetDataProtectionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataProtectionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDataProtectionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
