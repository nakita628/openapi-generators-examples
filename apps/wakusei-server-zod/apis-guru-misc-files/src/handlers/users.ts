import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      ids: z.string().exactOptional(),
      'q[username]': z.string().exactOptional(),
      'q[email]': z.string().exactOptional(),
      'q[notes]': z.string().exactOptional(),
      'q[admin]': z.string().exactOptional(),
      'q[allowed_ips]': z.string().exactOptional(),
      'q[password_validity_days]': z.string().exactOptional(),
      'q[ssl_required]': z.string().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(z.array(UserEntitySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ApiKeyEntitySchema))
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
    z.object({
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserCipherUseEntitySchema))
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
    z.object({
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      group_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(GroupUserEntitySchema))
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
    z.object({
      user_id: z.string(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      path: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      include_groups: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(PermissionEntitySchema))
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
    z.object({
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PublicKeyEntitySchema))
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
    z.object({
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(PublicKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
