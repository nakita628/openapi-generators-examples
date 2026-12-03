import { os } from '@orpc/server'
import { AllocateConnectionOnInterconnectRequestSchema, ConnectionSchema } from '../components'

export const postXAmzTargetOvertureServiceAllocateConnectionOnInterconnect = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.AllocateConnectionOnInterconnect',
    description:
      '<p>Deprecated. Use <a>AllocateHostedConnection</a> instead.</p> <p>Creates a hosted connection on an interconnect.</p> <p>Allocates a VLAN number and a specified amount of bandwidth for use by a hosted connection on the specified interconnect.</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(AllocateConnectionOnInterconnectRequestSchema)
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
