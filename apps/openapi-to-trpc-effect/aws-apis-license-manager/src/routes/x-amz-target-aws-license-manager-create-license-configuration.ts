import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLicenseConfigurationRequestSchema,
  CreateLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicenseConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLicenseConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLicenseConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
