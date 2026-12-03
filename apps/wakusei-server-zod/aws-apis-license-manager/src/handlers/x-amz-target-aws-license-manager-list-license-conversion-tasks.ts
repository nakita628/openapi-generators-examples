import { os } from '@orpc/server'
import {
  ListLicenseConversionTasksRequestSchema,
  ListLicenseConversionTasksResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListLicenseConversionTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks',
    description: 'Lists the license type conversion tasks for your account.',
    successDescription: 'Success',
  })
  .input(ListLicenseConversionTasksRequestSchema)
  .output(ListLicenseConversionTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
