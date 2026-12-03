import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListUsageForLicenseConfigurationRequestSchema,
  ListUsageForLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerListUsageForLicenseConfiguration: t.procedure
    .input(ListUsageForLicenseConfigurationRequestSchema)
    .output(ListUsageForLicenseConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
