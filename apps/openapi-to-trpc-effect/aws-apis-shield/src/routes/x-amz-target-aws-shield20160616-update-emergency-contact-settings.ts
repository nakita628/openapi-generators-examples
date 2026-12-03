import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateEmergencyContactSettingsRequestSchema,
  UpdateEmergencyContactSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616UpdateEmergencyContactSettingsRouter = t.router({
  postXAmzTargetAWSShield20160616UpdateEmergencyContactSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEmergencyContactSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateEmergencyContactSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
