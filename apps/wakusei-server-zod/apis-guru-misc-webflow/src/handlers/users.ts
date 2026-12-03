import { os } from '@orpc/server'
import * as z from 'zod'
import { PostUsersSchema, UserSchema, UsersSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users', successDescription: '200 response' })
  .input(
    z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
  )
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({ method: 'POST', path: '/users', successDescription: '200 response' })
  .input(PostUsersSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({ method: 'GET', path: '/users/{userId}', successDescription: '200 response' })
  .input(z.object({ userId: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({ method: 'DELETE', path: '/users/{userId}', successDescription: '200 response' })
  .input(z.object({ userId: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({ method: 'PATCH', path: '/users/{userId}', successDescription: '200 response' })
  .input(
    z.object({
      userId: z.string(),
      avatar: z.string().max(131072).nullable().exactOptional(),
      metadata: z.object({}).exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
