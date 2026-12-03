import { os } from '@orpc/server'
import { UpdateGroupRequestSchema, UpdateGroupResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreUpdateGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.UpdateGroup',
    description:
      'For the specified group in the specified identity store, updates the group metadata and attributes.',
    successDescription: 'Success',
  })
  .input(UpdateGroupRequestSchema)
  .output(UpdateGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
