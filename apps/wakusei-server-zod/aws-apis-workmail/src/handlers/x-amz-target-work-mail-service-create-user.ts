import { os } from '@orpc/server'
import { CreateUserRequestSchema, CreateUserResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceCreateUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.CreateUser',
    description:
      'Creates a user who can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.',
    successDescription: 'Success',
  })
  .input(CreateUserRequestSchema)
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
