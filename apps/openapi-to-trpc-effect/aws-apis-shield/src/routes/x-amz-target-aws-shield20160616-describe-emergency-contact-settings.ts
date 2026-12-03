import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEmergencyContactSettingsRequestSchema,
  DescribeEmergencyContactSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeEmergencyContactSettingsRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeEmergencyContactSettings: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEmergencyContactSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEmergencyContactSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
