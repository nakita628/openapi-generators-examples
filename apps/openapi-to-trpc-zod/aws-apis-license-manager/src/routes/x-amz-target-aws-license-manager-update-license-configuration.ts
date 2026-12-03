import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateLicenseConfigurationRequestSchema,
  UpdateLicenseConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerUpdateLicenseConfigurationRouter = t.router({
  postXAmzTargetAWSLicenseManagerUpdateLicenseConfiguration: t.procedure
    .input(UpdateLicenseConfigurationRequestSchema)
    .output(UpdateLicenseConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
