import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateProtectionGroupRequestSchema,
  CreateProtectionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616CreateProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616CreateProtectionGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProtectionGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateProtectionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
