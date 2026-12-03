import { os } from '@orpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101UpdateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.UpdateApplication',
    description: 'Updates metadata about an application.',
    successDescription: 'Success',
  })
  .input(UpdateApplicationRequestSchema)
  .output(UpdateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
