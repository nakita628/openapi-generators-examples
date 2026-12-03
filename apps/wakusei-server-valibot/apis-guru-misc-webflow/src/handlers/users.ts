import { os } from '@orpc/server'
import * as v from 'valibot'
import { PostUsersSchema, UserSchema, UsersSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users', successDescription: '200 response' })
  .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({ method: 'POST', path: '/users', successDescription: '200 response' })
  .input(PostUsersSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({ method: 'GET', path: '/users/{userId}', successDescription: '200 response' })
  .input(v.object({ userId: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({ method: 'DELETE', path: '/users/{userId}', successDescription: '200 response' })
  .input(v.object({ userId: v.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({ method: 'PATCH', path: '/users/{userId}', successDescription: '200 response' })
  .input(
    v.object({
      userId: v.string(),
      avatar: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(131072)))),
      metadata: v.optional(v.object({})),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
