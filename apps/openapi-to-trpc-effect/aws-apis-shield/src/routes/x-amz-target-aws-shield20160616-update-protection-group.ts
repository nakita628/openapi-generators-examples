import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateProtectionGroupRequestSchema,
  UpdateProtectionGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616UpdateProtectionGroupRouter = t.router({
  postXAmzTargetAWSShield20160616UpdateProtectionGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProtectionGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateProtectionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
