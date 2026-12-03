import { os } from '@orpc/server'
import {
  UpdateLicenseManagerReportGeneratorRequestSchema,
  UpdateLicenseManagerReportGeneratorResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGenerator = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
    description:
      '<p>Updates a report generator.</p> <p>After you make changes to a report generator, it starts generating new reports within 60 minutes of being updated.</p>',
    successDescription: 'Success',
  })
  .input(UpdateLicenseManagerReportGeneratorRequestSchema)
  .output(UpdateLicenseManagerReportGeneratorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
