import { os } from '@orpc/server'
import { DeleteGroupRequestSchema, DeleteGroupResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreDeleteGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.DeleteGroup',
    description: 'Delete a group within an identity store given <code>GroupId</code>.',
    successDescription: 'Success',
  })
  .input(DeleteGroupRequestSchema)
  .output(DeleteGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
