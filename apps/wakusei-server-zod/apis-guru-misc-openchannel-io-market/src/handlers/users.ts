import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      query: z.string().exactOptional(),
      sort: z.string().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ userId: z.string() }))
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
    z.object({
      userId: z.string(),
      type: z.string().exactOptional(),
      email: z.string().exactOptional(),
      username: z.string().exactOptional(),
      name: z.string().exactOptional(),
      customData: z.string().exactOptional(),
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
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}',
    tags: ['users : Find and modify users '],
    summary: 'Updates user fields',
  })
  .input(
    z.object({
      userId: z.string(),
      type: z.string().exactOptional(),
      email: z.string().exactOptional(),
      username: z.string().exactOptional(),
      name: z.string().exactOptional(),
      customData: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
