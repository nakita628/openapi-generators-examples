import { os } from '@orpc/server'
import { DeleteResourceSetRequestSchema } from '../components'

export const postXAmzTargetAWSFMS20180101DeleteResourceSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet',
    description: 'Deletes the specified <a>ResourceSet</a>.',
    successDescription: 'Success',
  })
  .input(DeleteResourceSetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
