import { initTRPC, TRPCError } from '@trpc/server'
import { CheckInLicenseRequestSchema, CheckInLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCheckInLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerCheckInLicense: t.procedure
    .input(CheckInLicenseRequestSchema)
    .output(CheckInLicenseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
