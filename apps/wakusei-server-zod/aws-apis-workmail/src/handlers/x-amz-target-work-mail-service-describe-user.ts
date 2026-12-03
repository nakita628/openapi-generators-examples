import { os } from '@orpc/server'
import { DescribeUserRequestSchema, DescribeUserResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceDescribeUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DescribeUser',
    description: 'Provides information regarding the user.',
    successDescription: 'Success',
  })
  .input(DescribeUserRequestSchema)
  .output(DescribeUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
