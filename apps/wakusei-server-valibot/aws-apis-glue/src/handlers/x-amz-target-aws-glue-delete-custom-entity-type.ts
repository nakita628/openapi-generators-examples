import { os } from '@orpc/server'
import {
  DeleteCustomEntityTypeRequestSchema,
  DeleteCustomEntityTypeResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueDeleteCustomEntityType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteCustomEntityType',
    description: 'Deletes a custom pattern by specifying its name.',
    successDescription: 'Success',
  })
  .input(DeleteCustomEntityTypeRequestSchema)
  .output(DeleteCustomEntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
