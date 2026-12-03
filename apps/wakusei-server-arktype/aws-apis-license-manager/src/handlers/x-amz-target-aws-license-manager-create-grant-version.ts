import { os } from '@orpc/server'
import { CreateGrantVersionRequestSchema, CreateGrantVersionResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerCreateGrantVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CreateGrantVersion',
    description:
      'Creates a new version of the specified grant. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
    successDescription: 'Success',
  })
  .input(CreateGrantVersionRequestSchema)
  .output(CreateGrantVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
