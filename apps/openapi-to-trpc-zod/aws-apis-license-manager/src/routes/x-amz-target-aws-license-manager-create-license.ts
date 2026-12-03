import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLicenseRequestSchema, CreateLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicense: t.procedure
    .input(CreateLicenseRequestSchema)
    .output(CreateLicenseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
