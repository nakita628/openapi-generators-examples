import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListFailuresForLicenseConfigurationOperationsRequestSchema,
  ListFailuresForLicenseConfigurationOperationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsRouter =
  t.router({
    postXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperations: t.procedure
      .input(ListFailuresForLicenseConfigurationOperationsRequestSchema)
      .output(ListFailuresForLicenseConfigurationOperationsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
