import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteLicenseManagerReportGeneratorRequestSchema,
  DeleteLicenseManagerReportGeneratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLicenseManagerReportGeneratorRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteLicenseManagerReportGeneratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
