import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLicenseManagerReportGeneratorRequestSchema,
  GetLicenseManagerReportGeneratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorRouter = t.router({
  postXAmzTargetAWSLicenseManagerGetLicenseManagerReportGenerator: t.procedure
    .input(GetLicenseManagerReportGeneratorRequestSchema)
    .output(GetLicenseManagerReportGeneratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
