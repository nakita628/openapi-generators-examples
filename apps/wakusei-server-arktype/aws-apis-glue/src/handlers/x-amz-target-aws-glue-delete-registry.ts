import { os } from '@orpc/server'
import { DeleteRegistryInputSchema, DeleteRegistryResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteRegistry = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteRegistry',
    description:
      'Delete the entire registry including schema and all of its versions. To get the status of the delete operation, you can call the <code>GetRegistry</code> API after the asynchronous call. Deleting a registry will deactivate all online operations for the registry such as the <code>UpdateRegistry</code>, <code>CreateSchema</code>, <code>UpdateSchema</code>, and <code>RegisterSchemaVersion</code> APIs. ',
    successDescription: 'Success',
  })
  .input(DeleteRegistryInputSchema)
  .output(DeleteRegistryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
