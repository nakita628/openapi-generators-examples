import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.optional(
        v.partial(v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() })),
      ),
      email: v.optional(v.string()),
      firstName: v.optional(v.string()),
      gender: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      lastName: v.optional(v.string()),
      login: v.optional(v.string()),
      mobilePhone: v.optional(v.string()),
      phone: v.optional(v.string()),
      positionName: v.optional(v.string()),
      timeZoneId: v.optional(v.string()),
      userGroupName: v.optional(v.string()),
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
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.optional(v.array(CustomFieldDTOSchema)),
      empty: v.optional(v.boolean()),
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
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFieldKey: v.string(),
    }),
  )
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
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFieldKey: v.string(),
      key: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(
        v.picklist([
          'TEXT',
          'DATE',
          'DATE_AND_TIME',
          'NUMBER',
          'CHECKBOX',
          'SELECTION',
          'MULTI_SELECTION',
        ]),
      ),
      value: v.optional(v.object({})),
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
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
