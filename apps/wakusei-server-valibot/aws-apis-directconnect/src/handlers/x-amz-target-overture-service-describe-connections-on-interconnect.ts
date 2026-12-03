import { os } from '@orpc/server'
import { ConnectionsSchema, DescribeConnectionsOnInterconnectRequestSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeConnectionsOnInterconnect = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeConnectionsOnInterconnect',
    description:
      '<p>Deprecated. Use <a>DescribeHostedConnections</a> instead.</p> <p>Lists the connections that have been provisioned on the specified interconnect.</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DescribeConnectionsOnInterconnectRequestSchema)
  .output(ConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
