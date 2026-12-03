import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
  UserSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users'],
    summary: 'Get all users',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing a list of users',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      email: z.string().exactOptional(),
      first_name: z.string().exactOptional(),
      last_name: z.string().exactOptional(),
      is_admin: z.stringbool().exactOptional(),
      is_locked: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(UserSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['users'],
    summary: 'Create user',
    description: 'Can only be used by an **administrative** user.',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(UserSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Get user',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the user',
  })
  .input(z.object({ id: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({
    method: 'PUT',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Update existing user',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    z.object({
      id: z.string(),
      email: z
        .string()
        .meta({ description: 'Email address', examples: ['user@intellifi.nl'] })
        .exactOptional(),
      first_name: z
        .string()
        .meta({ description: 'First name', examples: ['Foo'] })
        .exactOptional(),
      is_admin: z
        .boolean()
        .meta({ description: 'Whether or not this is an administrator.' })
        .exactOptional(),
      is_locked: z
        .boolean()
        .meta({ description: "Whether or not this user is locked and can't change the password." })
        .exactOptional(),
      last_name: z
        .string()
        .meta({ description: 'Last name', examples: ['Bar'] })
        .exactOptional(),
      password: z
        .string()
        .meta({ description: 'Password of the user', examples: ['password1'], writeOnly: true })
        .exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeCreatedSchema.exactOptional(),
      url: UrlSchema.exactOptional(),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Delete user',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
