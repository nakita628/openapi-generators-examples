import { os } from '@orpc/server'
import { ConnectionSchema, DeleteConnectionRequestSchema } from '../components'

export const postXAmzTargetOvertureServiceDeleteConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DeleteConnection',
    description:
      '<p>Deletes the specified connection.</p> <p>Deleting a connection only stops the Direct Connect port hour and data transfer charges. If you are partnering with any third parties to connect with the Direct Connect location, you must cancel your service with them separately.</p>',
    successDescription: 'Success',
  })
  .input(DeleteConnectionRequestSchema)
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
