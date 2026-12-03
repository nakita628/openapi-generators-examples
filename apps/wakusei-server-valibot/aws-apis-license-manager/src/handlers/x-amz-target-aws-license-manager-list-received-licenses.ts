import { os } from '@orpc/server'
import {
  ListReceivedLicensesRequestSchema,
  ListReceivedLicensesResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListReceivedLicenses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicenses',
    description: 'Lists received licenses.',
    successDescription: 'Success',
  })
  .input(ListReceivedLicensesRequestSchema)
  .output(ListReceivedLicensesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
