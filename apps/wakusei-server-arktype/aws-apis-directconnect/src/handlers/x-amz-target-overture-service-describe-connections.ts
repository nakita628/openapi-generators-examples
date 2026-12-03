import { os } from '@orpc/server'
import { ConnectionsSchema, DescribeConnectionsRequestSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeConnections',
    description: 'Displays the specified connection or all connections in this Region.',
    successDescription: 'Success',
  })
  .input(DescribeConnectionsRequestSchema)
  .output(ConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
