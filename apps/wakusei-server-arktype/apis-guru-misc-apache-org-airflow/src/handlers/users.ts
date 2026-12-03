import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  RoleSchema,
  UserCollectionItemSchema,
  UserCollectionSchema,
  UserSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['User'],
    summary: 'List users',
    description: 'Get a list of users.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order_by?': type('string'),
    }),
  )
  .output(UserCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['User'],
    summary: 'Create a user',
    description: 'Create a new user with unique username and email.\n\n*New in version 2.2.0*\n',
    successDescription: 'Success.',
  })
  .input(UserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['User'],
    summary: 'Get a user',
    description: 'Get a user with a specific username.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
  })
  .input(type({ username: type('string') }))
  .output(UserCollectionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsername = os
  .route({
    method: 'DELETE',
    path: '/users/{username}',
    tags: ['User'],
    summary: 'Delete a user',
    description: 'Delete a user with a specific username.\n\n*New in version 2.2.0*\n',
    successStatus: 204,
    successDescription: 'Success.',
  })
  .input(type({ username: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUsername = os
  .route({
    method: 'PATCH',
    path: '/users/{username}',
    tags: ['User'],
    summary: 'Update a user',
    description: 'Update fields for a user.\n\n*New in version 2.2.0*\n',
    successDescription: 'Success.',
  })
  .input(
    type({
      username: type('string'),
      'update_mask?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
