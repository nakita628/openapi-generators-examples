import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteLicenseManagerReportGeneratorRequestSchema,
  DeleteLicenseManagerReportGeneratorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorRouter = t.router({
  postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator: t.procedure
    .input(DeleteLicenseManagerReportGeneratorRequestSchema)
    .output(DeleteLicenseManagerReportGeneratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
