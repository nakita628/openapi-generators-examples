import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLicenseConfigurationRequestSchema,
  GetLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicenseConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(GetLicenseConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLicenseConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
