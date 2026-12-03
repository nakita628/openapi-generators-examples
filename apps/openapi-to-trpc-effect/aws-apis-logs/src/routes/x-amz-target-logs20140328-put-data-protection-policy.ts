import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutDataProtectionPolicyRequestSchema,
  PutDataProtectionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutDataProtectionPolicyRouter = t.router({
  postXAmzTargetLogs20140328PutDataProtectionPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutDataProtectionPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutDataProtectionPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
