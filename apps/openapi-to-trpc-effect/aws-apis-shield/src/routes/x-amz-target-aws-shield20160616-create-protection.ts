import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateProtectionRequestSchema, CreateProtectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616CreateProtectionRouter = t.router({
  postXAmzTargetAWSShield20160616CreateProtection: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProtectionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateProtectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
