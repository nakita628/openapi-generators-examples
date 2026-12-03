import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteProtectionGroupRequestSchema,
  DeleteProtectionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DeleteProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616DeleteProtectionGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProtectionGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteProtectionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
