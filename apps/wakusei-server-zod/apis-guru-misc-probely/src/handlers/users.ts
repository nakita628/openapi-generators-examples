import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserSchema,
  UserTitleSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users/',
    tags: ['Users'],
    summary: 'List users',
    successDescription: 'User list',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      count: PaginationCountSchema.exactOptional(),
      length: PaginationLengthSchema.exactOptional(),
      page: PaginationPageSchema.exactOptional(),
      page_total: PaginationPageTotalSchema.exactOptional(),
      results: z.array(UserSchema).meta({ description: 'User objects' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users/',
    tags: ['Users'],
    summary: 'Create/Reactivate a user.',
    successStatus: 201,
    successDescription: 'User object',
  })
  .input(
    z.object({
      email: UserEmailSchema,
      is_admin: UserIsAdminSchema.exactOptional(),
      name: UserNameSchema,
      title: UserTitleSchema.exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}/',
    tags: ['Users'],
    summary: 'Retrieve user',
    successDescription: 'User object',
  })
  .input(z.object({ id: IdSchema }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({
    method: 'PUT',
    path: '/users/{id}/',
    tags: ['Users'],
    summary: 'Update user',
    successDescription: 'User object',
  })
  .input(
    z.object({
      id: IdSchema,
      email: UserEmailSchema,
      is_admin: UserIsAdminSchema.exactOptional(),
      name: UserNameSchema,
      title: UserTitleSchema.exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/',
    tags: ['Users'],
    summary: 'Deactivate a user',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersId = os
  .route({
    method: 'PATCH',
    path: '/users/{id}/',
    tags: ['Users'],
    summary: 'Partial update user',
    successDescription: 'User object',
  })
  .input(
    z.object({
      id: IdSchema,
      email: UserEmailSchema,
      is_admin: UserIsAdminSchema.exactOptional(),
      name: UserNameSchema,
      title: UserTitleSchema.exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
