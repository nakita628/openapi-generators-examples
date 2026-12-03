import { initTRPC, TRPCError } from '@trpc/server'
import { GetLicenseUsageRequestSchema, GetLicenseUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseUsageRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicenseUsage: t.procedure
    .input(GetLicenseUsageRequestSchema)
    .output(GetLicenseUsageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
