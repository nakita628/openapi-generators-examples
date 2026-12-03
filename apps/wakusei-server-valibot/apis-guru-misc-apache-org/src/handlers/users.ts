import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      order_by: v.optional(v.string()),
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
  .input(v.object({ username: v.string() }))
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
  .input(v.object({ username: v.string() }))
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
    v.object({
      username: v.string(),
      update_mask: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(RoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
