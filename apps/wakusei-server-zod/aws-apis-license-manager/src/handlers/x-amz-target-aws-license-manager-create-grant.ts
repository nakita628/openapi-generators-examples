import { os } from '@orpc/server'
import { CreateGrantRequestSchema, CreateGrantResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerCreateGrant = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CreateGrant',
    description:
      'Creates a grant for the specified license. A grant shares the use of license entitlements with a specific Amazon Web Services account, an organization, or an organizational unit (OU). For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
    successDescription: 'Success',
  })
  .input(CreateGrantRequestSchema)
  .output(CreateGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
