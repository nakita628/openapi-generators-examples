import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListReceivedGrantsForOrganizationRequestSchema,
  ListReceivedGrantsForOrganizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationRouter = t.router({
  postXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganization: t.procedure
    .input(Schema.toStandardSchemaV1(ListReceivedGrantsForOrganizationRequestSchema))
    .output(Schema.toStandardSchemaV1(ListReceivedGrantsForOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
