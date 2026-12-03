import { os } from '@orpc/server'
import {
  ListAssociationsForLicenseConfigurationRequestSchema,
  ListAssociationsForLicenseConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
    description:
      '<p>Lists the resource associations for the specified license configuration.</p> <p>Resource associations need not consume licenses from a license configuration. For example, an AMI or a stopped instance might not consume a license (depending on the license rules).</p>',
    successDescription: 'Success',
  })
  .input(ListAssociationsForLicenseConfigurationRequestSchema)
  .output(ListAssociationsForLicenseConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
