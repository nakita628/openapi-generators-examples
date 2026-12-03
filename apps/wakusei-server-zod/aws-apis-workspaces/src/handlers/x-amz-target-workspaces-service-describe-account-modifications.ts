import { os } from '@orpc/server'
import {
  DescribeAccountModificationsRequestSchema,
  DescribeAccountModificationsResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeAccountModifications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
    description:
      'Retrieves a list that describes modifications to the configuration of Bring Your Own License (BYOL) for the specified account.',
    successDescription: 'Success',
  })
  .input(DescribeAccountModificationsRequestSchema)
  .output(DescribeAccountModificationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
