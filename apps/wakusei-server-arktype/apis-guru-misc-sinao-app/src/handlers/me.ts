import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Account'],
    summary: 'Get current user',
    description: 'Get current logged user, as `User` object',
    successDescription: 'Success',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMe = os
  .route({
    method: 'POST',
    path: '/me',
    tags: ['Account'],
    summary: 'Update current user',
    description: 'Update current user informations',
    successDescription: 'Success',
  })
  .input(
    type({
      'civility?': type('string'),
      'firstname?': type('string'),
      'lastname?': type('string'),
      'password?': type('string'),
      'email?': type('string.email'),
      'image?': type('File'),
      'metadata?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('unknown[]'),
        ).or('null'),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
