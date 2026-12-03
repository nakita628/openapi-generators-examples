import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(UserRequestEntitySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
