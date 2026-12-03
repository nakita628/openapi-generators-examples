import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListLicenseConfigurationsRequestSchema,
  ListLicenseConfigurationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseConfigurationsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseConfigurations: t.procedure
    .input(ListLicenseConfigurationsRequestSchema)
    .output(ListLicenseConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
