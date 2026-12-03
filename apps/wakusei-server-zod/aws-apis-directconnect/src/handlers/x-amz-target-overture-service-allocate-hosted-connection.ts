import { os } from '@orpc/server'
import { AllocateHostedConnectionRequestSchema, ConnectionSchema } from '../components'

export const postXAmzTargetOvertureServiceAllocateHostedConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.AllocateHostedConnection',
    description:
      '<p>Creates a hosted connection on the specified interconnect or a link aggregation group (LAG) of interconnects.</p> <p>Allocates a VLAN number and a specified amount of capacity (bandwidth) for use by a hosted connection on the specified interconnect or LAG of interconnects. Amazon Web Services polices the hosted connection for the specified capacity and the Direct Connect Partner must also police the hosted connection for the specified capacity.</p> <note> <p>Intended for use by Direct Connect Partners only.</p> </note>',
    successDescription: 'Success',
  })
  .input(AllocateHostedConnectionRequestSchema)
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
