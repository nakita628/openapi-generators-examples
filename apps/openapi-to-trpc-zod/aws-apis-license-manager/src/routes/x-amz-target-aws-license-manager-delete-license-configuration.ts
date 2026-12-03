import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteLicenseConfigurationRequestSchema,
  DeleteLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteLicenseConfiguration: t.procedure
    .input(DeleteLicenseConfigurationRequestSchema)
    .output(DeleteLicenseConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
