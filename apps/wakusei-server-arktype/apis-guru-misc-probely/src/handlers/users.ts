import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserSchema,
  UserTitleSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users/',
    tags: ['Users'],
    summary: 'List users',
    successDescription: 'User list',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(
    type({
      'count?': PaginationCountSchema,
      'length?': PaginationLengthSchema,
      'page?': PaginationPageSchema,
      'page_total?': PaginationPageTotalSchema,
      'results?': type(UserSchema).array().describe('User objects'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users/',
    tags: ['Users'],
    summary: 'Create/Reactivate a user.',
    successStatus: 201,
    successDescription: 'User object',
  })
  .input(
    type({
      email: UserEmailSchema,
      'is_admin?': UserIsAdminSchema,
      name: UserNameSchema,
      'title?': UserTitleSchema,
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}/',
    tags: ['Users'],
    summary: 'Retrieve user',
    successDescription: 'User object',
  })
  .input(type({ id: IdSchema }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({
    method: 'PUT',
    path: '/users/{id}/',
    tags: ['Users'],
    summary: 'Update user',
    successDescription: 'User object',
  })
  .input(
    type({
      id: IdSchema,
      email: UserEmailSchema,
      'is_admin?': UserIsAdminSchema,
      name: UserNameSchema,
      'title?': UserTitleSchema,
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/',
    tags: ['Users'],
    summary: 'Deactivate a user',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersId = os
  .route({
    method: 'PATCH',
    path: '/users/{id}/',
    tags: ['Users'],
    summary: 'Partial update user',
    successDescription: 'User object',
  })
  .input(
    type({
      id: IdSchema,
      email: UserEmailSchema,
      'is_admin?': UserIsAdminSchema,
      name: UserNameSchema,
      'title?': UserTitleSchema,
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
