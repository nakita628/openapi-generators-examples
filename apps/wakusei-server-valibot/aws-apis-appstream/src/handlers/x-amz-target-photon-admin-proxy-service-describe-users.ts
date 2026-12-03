import { os } from '@orpc/server'
import { DescribeUsersRequestSchema, DescribeUsersResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsers',
    description: 'Retrieves a list that describes one or more specified users in the user pool.',
    successDescription: 'Success',
  })
  .input(DescribeUsersRequestSchema)
  .output(DescribeUsersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
