import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string()),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ userId: v.string() }))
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
    v.object({
      userId: v.string(),
      type: v.optional(v.string()),
      email: v.optional(v.string()),
      username: v.optional(v.string()),
      name: v.optional(v.string()),
      customData: v.optional(v.string()),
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
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}',
    tags: ['users : Find and modify users '],
    summary: 'Updates user fields',
  })
  .input(
    v.object({
      userId: v.string(),
      type: v.optional(v.string()),
      email: v.optional(v.string()),
      username: v.optional(v.string()),
      name: v.optional(v.string()),
      customData: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
