import { os } from '@orpc/server'
import { ConnectionSchema, UpdateConnectionRequestSchema } from '../components'

export const postXAmzTargetOvertureServiceUpdateConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.UpdateConnection',
    description:
      "<p>Updates the Direct Connect dedicated connection configuration.</p> <p>You can update the following parameters for a connection:</p> <ul> <li> <p>The connection name</p> </li> <li> <p>The connection's MAC Security (MACsec) encryption mode.</p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(UpdateConnectionRequestSchema)
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
