import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users : Find and modify users '],
    summary: 'Returns a paginated list of users',
    description:
      '- Results are paginated and the default is value is 100 if no limit is provided\n',
  })
  .input(
    type({
      'query?': type('string'),
      'sort?': type('string'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['users : Find and modify users '],
    summary: 'Return a single user',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
  })
  .input(type({ userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserId = os
  .route({
    method: 'POST',
    path: '/users/{userId}',
    tags: ['users : Find and modify users '],
    summary: "Updates a single user or adds the user if they don't exist",
    successStatus: 201,
  })
  .input(
    type({
      userId: type('string'),
      'type?': type('string'),
      'email?': type('string'),
      'username?': type('string'),
      'name?': type('string'),
      'customData?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}',
    tags: ['users : Find and modify users '],
    summary: 'Removes a single user',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
    successStatus: 204,
  })
  .input(type({ userId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}',
    tags: ['users : Find and modify users '],
    summary: 'Updates user fields',
  })
  .input(
    type({
      userId: type('string'),
      'type?': type('string'),
      'email?': type('string'),
      'username?': type('string'),
      'name?': type('string'),
      'customData?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
