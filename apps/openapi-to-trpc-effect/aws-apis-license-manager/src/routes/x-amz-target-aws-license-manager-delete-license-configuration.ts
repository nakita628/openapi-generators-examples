import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteLicenseConfigurationRequestSchema,
  DeleteLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteLicenseConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLicenseConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLicenseConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
