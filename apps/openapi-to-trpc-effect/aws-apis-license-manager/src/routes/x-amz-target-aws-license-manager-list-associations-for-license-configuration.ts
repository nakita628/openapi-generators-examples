import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListAssociationsForLicenseConfigurationRequestSchema,
  ListAssociationsForLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(ListAssociationsForLicenseConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAssociationsForLicenseConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
