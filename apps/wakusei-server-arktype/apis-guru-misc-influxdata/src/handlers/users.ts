import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserResponseSchema, UserSchema, UsersSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'List all users',
    successDescription: 'A list of users',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'name?': type('string'),
      'id?': type('string'),
    }),
  )
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create a user',
    successStatus: 201,
    successDescription: 'User created',
  })
  .input(UserSchema)
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserID = os
  .route({
    method: 'GET',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Retrieve a user',
    successDescription: 'User details',
  })
  .input(type({ userID: type('string') }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserID = os
  .route({
    method: 'DELETE',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Delete a user',
    successStatus: 204,
    successDescription: 'User deleted',
  })
  .input(type({ userID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserID = os
  .route({
    method: 'PATCH',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Update a user',
    successDescription: 'User updated',
  })
  .input(
    type({
      userID: type('string'),
      'id?': type('string'),
      name: type('string'),
      'oauthID?': type('string'),
      'status?': type("'active' | 'inactive'").describe('If inactive the user is inactive.'),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIDPassword = os
  .route({
    method: 'POST',
    path: '/users/{userID}/password',
    tags: ['Users'],
    summary: 'Update a password',
    successStatus: 204,
    successDescription: 'Password successfully updated',
  })
  .input(type({ userID: type('string'), password: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
