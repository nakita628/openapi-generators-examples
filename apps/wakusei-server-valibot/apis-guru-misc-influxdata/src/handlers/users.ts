import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      after: v.optional(v.string()),
      name: v.optional(v.string()),
      id: v.optional(v.string()),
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
  .input(v.object({ userID: v.string() }))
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
  .input(v.object({ userID: v.string() }))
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
    v.object({
      userID: v.string(),
      id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      name: v.string(),
      oauthID: v.optional(v.string()),
      status: v.optional(
        v.pipe(
          v.optional(v.picklist(['active', 'inactive']), 'active'),
          v.description('If inactive the user is inactive.'),
        ),
      ),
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
  .input(v.object({ userID: v.string(), password: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
