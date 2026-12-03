import { os } from '@orpc/server'
import {
  DeleteLicenseManagerReportGeneratorRequestSchema,
  DeleteLicenseManagerReportGeneratorResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGenerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator',
    description:
      '<p>Deletes the specified report generator.</p> <p>This action deletes the report generator, which stops it from generating future reports. The action cannot be reversed. It has no effect on the previous reports from this generator.</p>',
    successDescription: 'Success',
  })
  .input(DeleteLicenseManagerReportGeneratorRequestSchema)
  .output(DeleteLicenseManagerReportGeneratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
