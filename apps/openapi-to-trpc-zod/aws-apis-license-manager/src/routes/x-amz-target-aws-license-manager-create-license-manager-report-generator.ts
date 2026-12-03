import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLicenseManagerReportGeneratorRequestSchema,
  CreateLicenseManagerReportGeneratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorRouter = t.router({
  postXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGenerator: t.procedure
    .input(CreateLicenseManagerReportGeneratorRequestSchema)
    .output(CreateLicenseManagerReportGeneratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
