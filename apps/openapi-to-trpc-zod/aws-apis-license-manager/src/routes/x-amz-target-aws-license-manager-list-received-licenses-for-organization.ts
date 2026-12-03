import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListReceivedLicensesForOrganizationRequestSchema,
  ListReceivedLicensesForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationRouter = t.router({
  postXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganization: t.procedure
    .input(ListReceivedLicensesForOrganizationRequestSchema)
    .output(ListReceivedLicensesForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
