import { os } from '@orpc/server'
import { CreateUserRequestSchema, CreateUserResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessCreateUser = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateUser',
    description: 'Creates a user.',
    successDescription: 'Success',
  })
  .input(CreateUserRequestSchema)
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
