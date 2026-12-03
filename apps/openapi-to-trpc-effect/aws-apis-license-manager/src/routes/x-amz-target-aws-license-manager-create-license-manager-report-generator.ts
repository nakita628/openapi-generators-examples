import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateLicenseManagerReportGeneratorRequestSchema,
  CreateLicenseManagerReportGeneratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGenerator: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLicenseManagerReportGeneratorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateLicenseManagerReportGeneratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
