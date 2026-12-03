import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetLicenseManagerReportGeneratorRequestSchema,
  GetLicenseManagerReportGeneratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicenseManagerReportGenerator: t.procedure
    .input(Schema.toStandardSchemaV1(GetLicenseManagerReportGeneratorRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLicenseManagerReportGeneratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
