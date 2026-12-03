import { os } from '@orpc/server'
import {
  ListReceivedGrantsForOrganizationRequestSchema,
  ListReceivedGrantsForOrganizationResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization',
    description: 'Lists the grants received for all accounts in the organization.',
    successDescription: 'Success',
  })
  .input(ListReceivedGrantsForOrganizationRequestSchema)
  .output(ListReceivedGrantsForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
