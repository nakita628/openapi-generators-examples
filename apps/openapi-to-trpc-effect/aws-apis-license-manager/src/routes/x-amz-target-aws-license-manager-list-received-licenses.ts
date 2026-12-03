import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListReceivedLicensesRequestSchema,
  ListReceivedLicensesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListReceivedLicensesRouter = t.router({
  postXAmzTargetAWSLicenseManagerListReceivedLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(ListReceivedLicensesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListReceivedLicensesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
