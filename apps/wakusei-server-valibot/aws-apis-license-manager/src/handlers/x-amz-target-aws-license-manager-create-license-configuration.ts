import { os } from '@orpc/server'
import {
  CreateLicenseConfigurationRequestSchema,
  CreateLicenseConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerCreateLicenseConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration',
    description:
      '<p>Creates a license configuration.</p> <p>A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), license affinity to host (how long a license must be associated with a host), and the number of licenses purchased and used.</p>',
    successDescription: 'Success',
  })
  .input(CreateLicenseConfigurationRequestSchema)
  .output(CreateLicenseConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
