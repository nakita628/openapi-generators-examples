import { os } from '@orpc/server'
import { CreateGroupRequestSchema, CreateGroupResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceCreateGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.CreateGroup',
    description:
      'Creates a group that can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
    successDescription: 'Success',
  })
  .input(CreateGroupRequestSchema)
  .output(CreateGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
