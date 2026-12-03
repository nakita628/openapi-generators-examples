import { os } from '@orpc/server'
import {
  GetLicenseManagerReportGeneratorRequestSchema,
  GetLicenseManagerReportGeneratorResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerGetLicenseManagerReportGenerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator',
    description: 'Gets information about the specified report generator.',
    successDescription: 'Success',
  })
  .input(GetLicenseManagerReportGeneratorRequestSchema)
  .output(GetLicenseManagerReportGeneratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
