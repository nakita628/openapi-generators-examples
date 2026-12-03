import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserRequestEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
