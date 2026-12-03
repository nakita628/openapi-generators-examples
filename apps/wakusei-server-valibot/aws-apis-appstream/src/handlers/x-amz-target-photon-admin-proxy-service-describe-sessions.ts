import { os } from '@orpc/server'
import { DescribeSessionsRequestSchema, DescribeSessionsResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDescribeSessions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
    description:
      'Retrieves a list that describes the streaming sessions for a specified stack and fleet. If a UserId is provided for the stack and fleet, only streaming sessions for that user are described. If an authentication type is not provided, the default is to authenticate users using a streaming URL.',
    successDescription: 'Success',
  })
  .input(DescribeSessionsRequestSchema)
  .output(DescribeSessionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
