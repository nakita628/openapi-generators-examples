import { os } from '@orpc/server'
import { DescribeAccountRequestSchema, DescribeAccountResultSchema } from '../components'

export const postXAmzTargetWorkspacesServiceDescribeAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeAccount',
    description:
      'Retrieves a list that describes the configuration of Bring Your Own License (BYOL) for the specified account.',
    successDescription: 'Success',
  })
  .input(DescribeAccountRequestSchema)
  .output(DescribeAccountResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
