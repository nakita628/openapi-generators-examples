import { os } from '@orpc/server'
import {
  CreateLicenseManagerReportGeneratorRequestSchema,
  CreateLicenseManagerReportGeneratorResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGenerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator',
    description: 'Creates a report generator.',
    successDescription: 'Success',
  })
  .input(CreateLicenseManagerReportGeneratorRequestSchema)
  .output(CreateLicenseManagerReportGeneratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
