import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListLicenseManagerReportGeneratorsRequestSchema,
  ListLicenseManagerReportGeneratorsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsRouter = t.router({
  postXAmzTargetAWSLicenseManagerListLicenseManagerReportGenerators: t.procedure
    .input(Schema.toStandardSchemaV1(ListLicenseManagerReportGeneratorsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListLicenseManagerReportGeneratorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
