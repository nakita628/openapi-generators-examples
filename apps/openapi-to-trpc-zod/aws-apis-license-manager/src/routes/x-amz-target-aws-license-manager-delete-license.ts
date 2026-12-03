import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLicenseRequestSchema, DeleteLicenseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteLicenseRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteLicense: t.procedure
    .input(DeleteLicenseRequestSchema)
    .output(DeleteLicenseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
