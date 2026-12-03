import { os } from '@orpc/server'
import {
  UpdateLicenseSpecificationsForResourceRequestSchema,
  UpdateLicenseSpecificationsForResourceResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
    description:
      '<p>Adds or removes the specified license configurations for the specified Amazon Web Services resource.</p> <p>You can update the license specifications of AMIs, instances, and hosts. You cannot update the license specifications for launch templates and CloudFormation templates, as they send license configurations to the operation that creates the resource.</p>',
    successDescription: 'Success',
  })
  .input(UpdateLicenseSpecificationsForResourceRequestSchema)
  .output(UpdateLicenseSpecificationsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
