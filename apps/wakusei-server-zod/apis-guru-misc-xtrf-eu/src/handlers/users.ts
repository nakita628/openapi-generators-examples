import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomFieldDTOSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'Returns list of simple users representations',
    description: 'Returns list of simple users representations',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Returns currently signed in user details.',
    description: 'Returns currently signed in user details.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeTimeZone = os
  .route({
    method: 'GET',
    path: '/users/me/timeZone',
    tags: ['Users'],
    summary: 'Returns time zone preferred by user currently signed in.',
    description: 'Returns time zone preferred by user currently signed in.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserId = os
  .route({
    method: 'GET',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Returns user details.',
    description: 'Returns user details.',
  })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserId = os
  .route({
    method: 'PUT',
    path: '/users/{userId}',
    tags: ['Users'],
    summary: 'Updates an existing user.',
    description: 'Updates an existing user.',
  })
  .input(
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      customFields: z
        .object({
          customFields: z.array(CustomFieldDTOSchema).exactOptional(),
          empty: z.boolean().exactOptional(),
        })
        .exactOptional(),
      email: z.string().exactOptional(),
      firstName: z.string().exactOptional(),
      gender: z.string().exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      lastName: z.string().exactOptional(),
      login: z.string().exactOptional(),
      mobilePhone: z.string().exactOptional(),
      phone: z.string().exactOptional(),
      positionName: z.string().exactOptional(),
      timeZoneId: z.string().exactOptional(),
      userGroupName: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdCustomFields = os
  .route({
    method: 'GET',
    path: '/users/{userId}/customFields',
    tags: ['Users'],
    summary: 'Returns custom fields of a given user.',
    description: 'Returns custom fields of a given user.',
  })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdCustomFields = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/customFields',
    tags: ['Users'],
    summary: 'Updates custom fields of a given user.',
    description: 'Updates custom fields of a given user.',
  })
  .input(
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdCustomFieldsCustomFieldKey = os
  .route({
    method: 'GET',
    path: '/users/{userId}/customFields/{customFieldKey}',
    tags: ['Users'],
    summary: 'Returns custom field of a given user.',
    description: 'Returns custom field of a given user.',
  })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdCustomFieldsCustomFieldKey = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/customFields/{customFieldKey}',
    tags: ['Users'],
    summary: 'Updates given custom field of a given user.',
    description: 'Updates given custom field of a given user.',
  })
  .input(
    z.object({
      userId: z.coerce.bigint().pipe(z.int64()),
      customFieldKey: z.string(),
      key: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z
        .enum([
          'TEXT',
          'DATE',
          'DATE_AND_TIME',
          'NUMBER',
          'CHECKBOX',
          'SELECTION',
          'MULTI_SELECTION',
        ])
        .exactOptional(),
      value: z.object({}).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserIdPassword = os
  .route({
    method: 'PUT',
    path: '/users/{userId}/password',
    tags: ['Users'],
    summary: "Sets user's password to a new value.",
    description: "Sets user's password to a new value.",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ userId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
