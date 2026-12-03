import { os } from '@orpc/server'
import {
  ListReceivedLicensesForOrganizationRequestSchema,
  ListReceivedLicensesForOrganizationResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization',
    description: 'Lists the licenses received for all accounts in the organization.',
    successDescription: 'Success',
  })
  .input(ListReceivedLicensesForOrganizationRequestSchema)
  .output(ListReceivedLicensesForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
