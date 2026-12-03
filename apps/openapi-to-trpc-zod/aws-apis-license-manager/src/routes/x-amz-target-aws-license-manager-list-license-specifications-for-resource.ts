import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListLicenseSpecificationsForResourceRequestSchema,
  ListLicenseSpecificationsForResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResource: t.procedure
    .input(ListLicenseSpecificationsForResourceRequestSchema)
    .output(ListLicenseSpecificationsForResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
