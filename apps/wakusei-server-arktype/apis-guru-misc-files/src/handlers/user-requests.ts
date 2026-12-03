import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserRequestEntitySchema } from '../components'

export const getUserRequests = os
  .route({
    method: 'GET',
    path: '/user_requests',
    tags: ['user_requests'],
    summary: 'List User Requests',
    description: 'List User Requests',
    successDescription: 'A list of UserRequests objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(UserRequestEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserRequests = os
  .route({
    method: 'POST',
    path: '/user_requests',
    tags: ['user_requests'],
    summary: 'Create User Request',
    description: 'Create User Request',
    successStatus: 201,
    successDescription: 'The UserRequests object.',
  })
  .output(UserRequestEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserRequestsId = os
  .route({
    method: 'GET',
    path: '/user_requests/{id}',
    tags: ['user_requests'],
    summary: 'Show User Request',
    description: 'Show User Request',
    successDescription: 'The UserRequests object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(UserRequestEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserRequestsId = os
  .route({
    method: 'DELETE',
    path: '/user_requests/{id}',
    tags: ['user_requests'],
    summary: 'Delete User Request',
    description: 'Delete User Request',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
