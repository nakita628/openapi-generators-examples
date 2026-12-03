import { os } from '@orpc/server'
import { CreateGroupRequestSchema, CreateGroupResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreCreateGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.CreateGroup',
    description: 'Creates a group within the specified identity store.',
    successDescription: 'Success',
  })
  .input(CreateGroupRequestSchema)
  .output(CreateGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
