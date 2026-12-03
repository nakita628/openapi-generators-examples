import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiKeyEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  PublicKeyEntitySchema,
  UserCipherUseEntitySchema,
  UserEntitySchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['users'],
    summary: 'List Users',
    description: 'List Users',
    successDescription: 'A list of Users objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
      ids: v.optional(v.string()),
      'q[username]': v.optional(v.string()),
      'q[email]': v.optional(v.string()),
      'q[notes]': v.optional(v.string()),
      'q[admin]': v.optional(v.string()),
      'q[allowed_ips]': v.optional(v.string()),
      'q[password_validity_days]': v.optional(v.string()),
      'q[ssl_required]': v.optional(v.string()),
      search: v.optional(v.string()),
    }),
  )
  .output(v.array(UserEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['users'],
    summary: 'Create User',
    description: 'Create User',
    successStatus: 201,
    successDescription: 'The Users object.',
  })
  .output(UserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Show User',
    description: 'Show User',
    successDescription: 'The Users object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(UserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Delete User',
    description: 'Delete User',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersId = os
  .route({
    method: 'PATCH',
    path: '/users/{id}',
    tags: ['users'],
    summary: 'Update User',
    description: 'Update User',
    successDescription: 'The Users object.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(UserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersId2faReset = os
  .route({
    method: 'POST',
    path: '/users/{id}/2fa/reset',
    tags: ['users'],
    summary:
      'Trigger 2FA Reset process for user who has lost access to their existing 2FA methods.',
    description:
      'Trigger 2FA Reset process for user who has lost access to their existing 2FA methods.',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdResendWelcomeEmail = os
  .route({
    method: 'POST',
    path: '/users/{id}/resend_welcome_email',
    tags: ['users'],
    summary: 'Resend user welcome email',
    description: 'Resend user welcome email',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdUnlock = os
  .route({
    method: 'POST',
    path: '/users/{id}/unlock',
    tags: ['users'],
    summary: 'Unlock user who has been locked out due to failed logins.',
    description: 'Unlock user who has been locked out due to failed logins.',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdApiKeys = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/api_keys',
    tags: ['users'],
    summary: 'List Api Keys',
    description: 'List Api Keys',
    successDescription: 'A list of ApiKeys objects.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
    }),
  )
  .output(v.array(ApiKeyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdApiKeys = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/api_keys',
    tags: ['users'],
    summary: 'Create Api Key',
    description: 'Create Api Key',
    successStatus: 201,
    successDescription: 'The ApiKeys object.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ApiKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdCipherUses = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/cipher_uses',
    tags: ['users'],
    summary: 'List User Cipher Uses',
    description: 'List User Cipher Uses',
    successDescription: 'A list of UserCipherUses objects.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(UserCipherUseEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdGroups = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/groups',
    tags: ['users'],
    summary: 'List Group Users',
    description: 'List Group Users',
    successDescription: 'A list of GroupUsers objects.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(GroupUserEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPermissions = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/permissions',
    tags: ['users'],
    summary: 'List Permissions',
    description: 'List Permissions',
    successDescription: 'A list of Permissions objects.',
  })
  .input(
    v.object({
      user_id: v.string(),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
      path: v.optional(v.string()),
      group_id: v.optional(v.string()),
      include_groups: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(PermissionEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserIdPublicKeys = os
  .route({
    method: 'GET',
    path: '/users/{user_id}/public_keys',
    tags: ['users'],
    summary: 'List Public Keys',
    description: 'List Public Keys',
    successDescription: 'A list of PublicKeys objects.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(PublicKeyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUserIdPublicKeys = os
  .route({
    method: 'POST',
    path: '/users/{user_id}/public_keys',
    tags: ['users'],
    summary: 'Create Public Key',
    description: 'Create Public Key',
    successStatus: 201,
    successDescription: 'The PublicKeys object.',
  })
  .input(
    v.object({
      user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
