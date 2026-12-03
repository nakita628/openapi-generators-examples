import { os } from '@orpc/server'
import { CreateApplicationRequestSchema, CreateApplicationResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101CreateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.CreateApplication',
    description: 'Creates an application with the given name and description.',
    successDescription: 'Success',
  })
  .input(CreateApplicationRequestSchema)
  .output(CreateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
