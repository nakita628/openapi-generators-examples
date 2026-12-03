import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'ids?': type('string'),
      'q[username]?': type('string'),
      'q[email]?': type('string'),
      'q[notes]?': type('string'),
      'q[admin]?': type('string'),
      'q[allowed_ips]?': type('string'),
      'q[password_validity_days]?': type('string'),
      'q[ssl_required]?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(type(UserEntitySchema).array())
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    }),
  )
  .output(type(ApiKeyEntitySchema).array())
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
    type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(UserCipherUseEntitySchema).array())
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
    type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(GroupUserEntitySchema).array())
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
    type({
      user_id: type('string'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'path?': type('string'),
      'group_id?': type('string'),
      'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PermissionEntitySchema).array())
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
    type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(PublicKeyEntitySchema).array())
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
    type({
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
