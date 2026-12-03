import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListReceivedLicensesForOrganizationRequestSchema,
  ListReceivedLicensesForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationRouter = t.router({
  postXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(ListReceivedLicensesForOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(ListReceivedLicensesForOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
