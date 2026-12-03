import { os } from '@orpc/server'
import { GetResourceSetRequestSchema, GetResourceSetResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetResourceSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetResourceSet',
    description: 'Gets information about a specific resource set.',
    successDescription: 'Success',
  })
  .input(GetResourceSetRequestSchema)
  .output(GetResourceSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
