import { os } from '@orpc/server'
import {
  ListLicenseManagerReportGeneratorsRequestSchema,
  ListLicenseManagerReportGeneratorsResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListLicenseManagerReportGenerators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators',
    description: 'Lists the report generators for your account.',
    successDescription: 'Success',
  })
  .input(ListLicenseManagerReportGeneratorsRequestSchema)
  .output(ListLicenseManagerReportGeneratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
