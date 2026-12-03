import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdResponseSchema,
  UserCreateSchema,
  UserListResponseSchema,
  UserResponseSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'List users',
    successDescription: 'Users',
  })
  .input(
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
      'search?': type('string'),
      'filter[username]?': type('string'),
      'filter[email]?': type('string'),
      'filter[user_group]?': type('string'),
      'filter[enabled]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(UserListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create user (admin)',
    successStatus: 201,
    successDescription: 'User created',
  })
  .input(UserCreateSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Get user',
    successDescription: 'User',
  })
  .input(type({ userId: type('string.uuid') }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Delete user (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ userId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Update user',
    successDescription: 'User updated',
  })
  .input(
    type({
      userId: type('string.uuid'),
      'partid?': type('number.integer'),
      'email?': type('string'),
      'password?': type('string'),
      'name?': type('string').describe('Display name (users.full_name)'),
      'enabled?': type('boolean'),
      'firstname?': type('string'),
      'lastname?': type('string'),
      'department?': type('string'),
      'user_group?': type('string'),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
