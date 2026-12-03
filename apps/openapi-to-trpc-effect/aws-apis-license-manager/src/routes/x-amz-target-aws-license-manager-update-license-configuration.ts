import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateLicenseConfigurationRequestSchema,
  UpdateLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerUpdateLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerUpdateLicenseConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLicenseConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLicenseConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
