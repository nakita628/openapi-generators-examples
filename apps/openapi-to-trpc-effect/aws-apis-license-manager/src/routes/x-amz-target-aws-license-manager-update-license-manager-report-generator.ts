import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateLicenseManagerReportGeneratorRequestSchema,
  UpdateLicenseManagerReportGeneratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorRouter = t.router({
  postXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGenerator: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateLicenseManagerReportGeneratorRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateLicenseManagerReportGeneratorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
