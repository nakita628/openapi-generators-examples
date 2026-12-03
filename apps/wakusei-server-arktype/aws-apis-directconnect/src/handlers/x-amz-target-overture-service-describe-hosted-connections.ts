import { os } from '@orpc/server'
import { ConnectionsSchema, DescribeHostedConnectionsRequestSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeHostedConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeHostedConnections',
    description:
      '<p>Lists the hosted connections that have been provisioned on the specified interconnect or link aggregation group (LAG).</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeHostedConnectionsRequestSchema)
  .output(ConnectionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
