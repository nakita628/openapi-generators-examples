import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListAssociationsForLicenseConfigurationRequestSchema,
  ListAssociationsForLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfiguration: t.procedure
    .input(ListAssociationsForLicenseConfigurationRequestSchema)
    .output(ListAssociationsForLicenseConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
