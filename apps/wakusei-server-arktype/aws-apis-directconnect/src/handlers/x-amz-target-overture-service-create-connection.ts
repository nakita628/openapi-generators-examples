import { os } from '@orpc/server'
import { ConnectionSchema, CreateConnectionRequestSchema } from '../components'

export const postXAmzTargetOvertureServiceCreateConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.CreateConnection',
    description:
      '<p>Creates a connection between a customer network and a specific Direct Connect location.</p> <p>A connection links your internal network to an Direct Connect location over a standard Ethernet fiber-optic cable. One end of the cable is connected to your router, the other to an Direct Connect router.</p> <p>To find the locations for your Region, use <a>DescribeLocations</a>.</p> <p>You can automatically add the new connection to a link aggregation group (LAG) by specifying a LAG ID in the request. This ensures that the new connection is allocated on the same Direct Connect endpoint that hosts the specified LAG. If there are no available ports on the endpoint, the request fails and no connection is created.</p>',
    successDescription: 'Success',
  })
  .input(CreateConnectionRequestSchema)
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
