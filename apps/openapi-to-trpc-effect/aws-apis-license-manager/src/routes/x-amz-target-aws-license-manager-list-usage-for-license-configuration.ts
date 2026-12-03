import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListUsageForLicenseConfigurationRequestSchema,
  ListUsageForLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerListUsageForLicenseConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(ListUsageForLicenseConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(ListUsageForLicenseConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
