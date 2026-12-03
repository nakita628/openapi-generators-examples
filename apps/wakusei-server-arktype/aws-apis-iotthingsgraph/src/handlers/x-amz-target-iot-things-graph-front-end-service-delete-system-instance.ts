import { os } from '@orpc/server'
import {
  DeleteSystemInstanceRequestSchema,
  DeleteSystemInstanceResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceDeleteSystemInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DeleteSystemInstance',
    description:
      '<p>Deletes a system instance. Only system instances that have never been deployed, or that have been undeployed can be deleted.</p> <p>Users can create a new system instance that has the same ID as a deleted system instance.</p>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DeleteSystemInstanceRequestSchema)
  .output(DeleteSystemInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
