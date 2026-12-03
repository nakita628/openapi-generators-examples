import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateLicenseSpecificationsForResourceRequestSchema,
  UpdateLicenseSpecificationsForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceRouter = t.router({
  postXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResource: t.procedure
    .input(UpdateLicenseSpecificationsForResourceRequestSchema)
    .output(UpdateLicenseSpecificationsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
