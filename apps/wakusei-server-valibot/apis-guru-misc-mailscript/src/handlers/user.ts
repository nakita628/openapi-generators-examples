import { os } from '@orpc/server'
import { UpdateUserRequestSchema, UserSchema } from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['user'],
    summary: 'Get the authenticated user',
    successDescription: 'successful operation',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUser = os
  .route({
    method: 'PUT',
    path: '/user',
    tags: ['user'],
    summary: 'Update a user',
    successDescription: 'Successful update operation',
  })
  .input(UpdateUserRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
