import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IdResponseSchema,
  UserCreateSchema,
  UserListResponseSchema,
  UserResponseSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'List users',
    successDescription: 'Users',
  })
  .input(
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
      search: z.string().exactOptional(),
      'filter[username]': z.string().exactOptional(),
      'filter[email]': z.string().exactOptional(),
      'filter[user_group]': z.string().exactOptional(),
      'filter[enabled]': z.stringbool().exactOptional(),
    }),
  )
  .output(UserListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create user (admin)',
    successStatus: 201,
    successDescription: 'User created',
  })
  .input(UserCreateSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Get user',
    successDescription: 'User',
  })
  .input(z.object({ userId: z.uuid() }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Delete user (admin)',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(z.object({ userId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Update user',
    successDescription: 'User updated',
  })
  .input(
    z.object({
      userId: z.uuid(),
      partid: z.int().exactOptional(),
      email: z.string().exactOptional(),
      password: z.string().exactOptional(),
      name: z.string().meta({ description: 'Display name (users.full_name)' }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      firstname: z.string().exactOptional(),
      lastname: z.string().exactOptional(),
      department: z.string().exactOptional(),
      user_group: z.string().exactOptional(),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
