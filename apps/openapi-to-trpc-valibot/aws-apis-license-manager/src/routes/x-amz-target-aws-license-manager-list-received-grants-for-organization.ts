import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListReceivedGrantsForOrganizationRequestSchema,
  ListReceivedGrantsForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationRouter = t.router({
  postXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganization: t.procedure
    .input(ListReceivedGrantsForOrganizationRequestSchema)
    .output(ListReceivedGrantsForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
