import { os } from '@orpc/server'
import { DeleteGroupRequestSchema, DeleteGroupResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceDeleteGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DeleteGroup',
    description: 'Deletes a group from WorkMail.',
    successDescription: 'Success',
  })
  .input(DeleteGroupRequestSchema)
  .output(DeleteGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
