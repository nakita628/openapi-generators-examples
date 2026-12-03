import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(UserSchema), v.description('User objects')),
      }),
    ),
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
    v.object({
      email: UserEmailSchema,
      is_admin: v.optional(UserIsAdminSchema),
      name: UserNameSchema,
      title: v.optional(UserTitleSchema),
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
  .input(v.object({ id: IdSchema }))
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
    v.object({
      id: IdSchema,
      email: UserEmailSchema,
      is_admin: v.optional(UserIsAdminSchema),
      name: UserNameSchema,
      title: v.optional(UserTitleSchema),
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
  .input(v.object({ id: IdSchema }))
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
    v.object({
      id: IdSchema,
      email: UserEmailSchema,
      is_admin: v.optional(UserIsAdminSchema),
      name: UserNameSchema,
      title: v.optional(UserTitleSchema),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
