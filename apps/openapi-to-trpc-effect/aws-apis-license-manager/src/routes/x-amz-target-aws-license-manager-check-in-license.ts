import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckInLicenseRequestSchema, CheckInLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCheckInLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerCheckInLicense: t.procedure
    .input(Schema.toStandardSchemaV1(CheckInLicenseRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckInLicenseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
