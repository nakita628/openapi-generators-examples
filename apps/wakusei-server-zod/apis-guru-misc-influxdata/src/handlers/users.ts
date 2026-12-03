import { os } from '@orpc/server'
import * as z from 'zod'
import { UserResponseSchema, UserSchema, UsersSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'List all users',
    successDescription: 'A list of users',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      after: z.string().exactOptional(),
      name: z.string().exactOptional(),
      id: z.string().exactOptional(),
    }),
  )
  .output(UsersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create a user',
    successStatus: 201,
    successDescription: 'User created',
  })
  .input(UserSchema)
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserID = os
  .route({
    method: 'GET',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Retrieve a user',
    successDescription: 'User details',
  })
  .input(z.object({ userID: z.string() }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserID = os
  .route({
    method: 'DELETE',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Delete a user',
    successStatus: 204,
    successDescription: 'User deleted',
  })
  .input(z.object({ userID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserID = os
  .route({
    method: 'PATCH',
    path: '/users/{userID}',
    tags: ['Users'],
    summary: 'Update a user',
    successDescription: 'User updated',
  })
  .input(
    z.object({
      userID: z.string(),
      id: z.string().meta({ readOnly: true }).exactOptional(),
      name: z.string(),
      oauthID: z.string().exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .default('active')
        .meta({ description: 'If inactive the user is inactive.' })
        .exactOptional(),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIDPassword = os
  .route({
    method: 'POST',
    path: '/users/{userID}/password',
    tags: ['Users'],
    summary: 'Update a password',
    successStatus: 204,
    successDescription: 'Password successfully updated',
  })
  .input(z.object({ userID: z.string(), password: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
