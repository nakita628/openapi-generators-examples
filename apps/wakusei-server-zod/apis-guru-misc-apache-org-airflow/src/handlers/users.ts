import { os } from '@orpc/server'
import * as z from 'zod'
import {
  RoleSchema,
  UserCollectionItemSchema,
  UserCollectionSchema,
  UserSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['User'],
    summary: 'List users',
    description: 'Get a list of users.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      order_by: z.string().exactOptional(),
    }),
  )
  .output(UserCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['User'],
    summary: 'Create a user',
    description: 'Create a new user with unique username and email.\n\n*New in version 2.2.0*\n',
    successDescription: 'Success.',
  })
  .input(UserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsername = os
  .route({
    method: 'GET',
    path: '/users/{username}',
    tags: ['User'],
    summary: 'Get a user',
    description: 'Get a user with a specific username.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success.',
  })
  .input(z.object({ username: z.string() }))
  .output(UserCollectionItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsername = os
  .route({
    method: 'DELETE',
    path: '/users/{username}',
    tags: ['User'],
    summary: 'Delete a user',
    description: 'Delete a user with a specific username.\n\n*New in version 2.2.0*\n',
    successStatus: 204,
    successDescription: 'Success.',
  })
  .input(z.object({ username: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUsername = os
  .route({
    method: 'PATCH',
    path: '/users/{username}',
    tags: ['User'],
    summary: 'Update a user',
    description: 'Update fields for a user.\n\n*New in version 2.2.0*\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      username: z.string(),
      update_mask: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
