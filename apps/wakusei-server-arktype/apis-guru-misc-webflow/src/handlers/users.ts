import { os } from '@orpc/server'
import { type } from 'arktype'
import { PostUsersSchema, UserSchema, UsersSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users', successDescription: '200 response' })
  .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({ method: 'POST', path: '/users', successDescription: '200 response' })
  .input(PostUsersSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({ method: 'GET', path: '/users/{userId}', successDescription: '200 response' })
  .input(type({ userId: type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({ method: 'DELETE', path: '/users/{userId}', successDescription: '200 response' })
  .input(type({ userId: type('string') }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({ method: 'PATCH', path: '/users/{userId}', successDescription: '200 response' })
  .input(
    type({
      userId: type('string'),
      'avatar?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
        ),
      ).or('null'),
      'metadata?': type({}),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
