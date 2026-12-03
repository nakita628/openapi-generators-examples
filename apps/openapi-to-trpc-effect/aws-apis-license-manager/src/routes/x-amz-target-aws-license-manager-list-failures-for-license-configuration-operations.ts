import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListFailuresForLicenseConfigurationOperationsRequestSchema,
  ListFailuresForLicenseConfigurationOperationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsRouter =
  t.router({
    postXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperations: t.procedure
      .input(Schema.toStandardSchemaV1(ListFailuresForLicenseConfigurationOperationsRequestSchema))
      .output(
        Schema.toStandardSchemaV1(ListFailuresForLicenseConfigurationOperationsResponseSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
