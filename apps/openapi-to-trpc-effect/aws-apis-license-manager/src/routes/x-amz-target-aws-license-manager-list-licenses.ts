import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListLicensesRequestSchema, ListLicensesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicensesRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(ListLicensesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListLicensesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
