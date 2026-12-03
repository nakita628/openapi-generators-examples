import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProtectionRequestSchema, DeleteProtectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DeleteProtectionRouter = t.router({
  postXAmzTargetAWSShield20160616DeleteProtection: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProtectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteProtectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
