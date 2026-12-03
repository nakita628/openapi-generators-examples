import { os } from '@orpc/server'
import { DeleteSchemaInputSchema, DeleteSchemaResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteSchema = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteSchema',
    description:
      'Deletes the entire schema set, including the schema set and all of its versions. To get the status of the delete operation, you can call <code>GetSchema</code> API after the asynchronous call. Deleting a registry will deactivate all online operations for the schema, such as the <code>GetSchemaByDefinition</code>, and <code>RegisterSchemaVersion</code> APIs.',
    successDescription: 'Success',
  })
  .input(DeleteSchemaInputSchema)
  .output(DeleteSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
