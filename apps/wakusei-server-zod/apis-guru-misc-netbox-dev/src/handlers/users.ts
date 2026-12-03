import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GroupSchema,
  IPNetworkSchema,
  ObjectPermissionSchema,
  TokenSchema,
  UserSchema,
  WritableObjectPermissionSchema,
  WritableTokenSchema,
  WritableUserSchema,
} from '../components'

export const getUsersConfig = os
  .route({
    method: 'GET',
    path: '/users/config/',
    tags: ['users'],
    description: 'Return the UserConfig for the currently authenticated User.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersGroups = os
  .route({ method: 'GET', path: '/users/groups/', tags: ['users'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      q: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(GroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersGroups = os
  .route({ method: 'POST', path: '/users/groups/', tags: ['users'], successStatus: 201 })
  .input(GroupSchema)
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersGroups = os
  .route({ method: 'PUT', path: '/users/groups/', tags: ['users'] })
  .input(GroupSchema)
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersGroups = os
  .route({ method: 'DELETE', path: '/users/groups/', tags: ['users'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersGroups = os
  .route({ method: 'PATCH', path: '/users/groups/', tags: ['users'] })
  .input(GroupSchema)
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersGroupsId = os
  .route({ method: 'GET', path: '/users/groups/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersGroupsId = os
  .route({ method: 'PUT', path: '/users/groups/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(150),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      user_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersGroupsId = os
  .route({ method: 'DELETE', path: '/users/groups/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersGroupsId = os
  .route({ method: 'PATCH', path: '/users/groups/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(150),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      user_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersPermissions = os
  .route({ method: 'GET', path: '/users/permissions/', tags: ['users'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      enabled: z.string().exactOptional(),
      object_types: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      user: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      group: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      object_types__n: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      user_id__n: z.string().exactOptional(),
      user__n: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(ObjectPermissionSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersPermissions = os
  .route({ method: 'POST', path: '/users/permissions/', tags: ['users'], successStatus: 201 })
  .input(WritableObjectPermissionSchema)
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersPermissions = os
  .route({ method: 'PUT', path: '/users/permissions/', tags: ['users'] })
  .input(WritableObjectPermissionSchema)
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersPermissions = os
  .route({ method: 'DELETE', path: '/users/permissions/', tags: ['users'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersPermissions = os
  .route({ method: 'PATCH', path: '/users/permissions/', tags: ['users'] })
  .input(WritableObjectPermissionSchema)
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersPermissionsId = os
  .route({ method: 'GET', path: '/users/permissions/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersPermissionsId = os
  .route({ method: 'PUT', path: '/users/permissions/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      actions: z
        .array(z.string().min(1).max(30))
        .meta({ description: 'The list of actions granted by this permission' }),
      constraints: z
        .object({})
        .nullable()
        .meta({
          description: 'Queryset filter matching the applicable objects of the selected type(s)',
        })
        .exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      name: z.string().min(1).max(100),
      object_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      users: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
    }),
  )
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersPermissionsId = os
  .route({
    method: 'DELETE',
    path: '/users/permissions/{id}/',
    tags: ['users'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersPermissionsId = os
  .route({ method: 'PATCH', path: '/users/permissions/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      actions: z
        .array(z.string().min(1).max(30))
        .meta({ description: 'The list of actions granted by this permission' }),
      constraints: z
        .object({})
        .nullable()
        .meta({
          description: 'Queryset filter matching the applicable objects of the selected type(s)',
        })
        .exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      enabled: z.boolean().exactOptional(),
      groups: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      name: z.string().min(1).max(100),
      object_types: z.array(z.string()).refine((val) => new Set(val).size === val.length),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      users: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
    }),
  )
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTokens = os
  .route({ method: 'GET', path: '/users/tokens/', tags: ['users'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      key: z.string().exactOptional(),
      write_enabled: z.string().exactOptional(),
      description: z.string().exactOptional(),
      q: z.string().exactOptional(),
      user_id: z.string().exactOptional(),
      user: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      expires: z.string().exactOptional(),
      expires__gte: z.string().exactOptional(),
      expires__lte: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      key__n: z.string().exactOptional(),
      key__ic: z.string().exactOptional(),
      key__nic: z.string().exactOptional(),
      key__iew: z.string().exactOptional(),
      key__niew: z.string().exactOptional(),
      key__isw: z.string().exactOptional(),
      key__nisw: z.string().exactOptional(),
      key__ie: z.string().exactOptional(),
      key__nie: z.string().exactOptional(),
      key__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      user_id__n: z.string().exactOptional(),
      user__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(TokenSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersTokens = os
  .route({ method: 'POST', path: '/users/tokens/', tags: ['users'], successStatus: 201 })
  .input(WritableTokenSchema)
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersTokens = os
  .route({ method: 'PUT', path: '/users/tokens/', tags: ['users'] })
  .input(WritableTokenSchema)
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersTokens = os
  .route({ method: 'DELETE', path: '/users/tokens/', tags: ['users'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersTokens = os
  .route({ method: 'PATCH', path: '/users/tokens/', tags: ['users'] })
  .input(WritableTokenSchema)
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersTokensProvision = os
  .route({
    method: 'POST',
    path: '/users/tokens/provision/',
    tags: ['users'],
    description: 'Non-authenticated REST API endpoint via which a user may create a Token.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTokensId = os
  .route({ method: 'GET', path: '/users/tokens/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersTokensId = os
  .route({ method: 'PUT', path: '/users/tokens/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      allowed_ips: z.array(IPNetworkSchema).default([]).exactOptional(),
      created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      key: z.string().length(40).exactOptional(),
      last_used: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      user: z.int(),
      write_enabled: z
        .boolean()
        .meta({ description: 'Permit create/update/delete operations using this key' })
        .exactOptional(),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersTokensId = os
  .route({ method: 'DELETE', path: '/users/tokens/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersTokensId = os
  .route({ method: 'PATCH', path: '/users/tokens/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      allowed_ips: z.array(IPNetworkSchema).default([]).exactOptional(),
      created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      expires: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      key: z.string().length(40).exactOptional(),
      last_used: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      user: z.int(),
      write_enabled: z
        .boolean()
        .meta({ description: 'Permit create/update/delete operations using this key' })
        .exactOptional(),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsers = os
  .route({ method: 'GET', path: '/users/users/', tags: ['users'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      username: z.string().exactOptional(),
      first_name: z.string().exactOptional(),
      last_name: z.string().exactOptional(),
      email: z.string().exactOptional(),
      is_staff: z.string().exactOptional(),
      is_active: z.string().exactOptional(),
      q: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      group: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      username__n: z.string().exactOptional(),
      username__ic: z.string().exactOptional(),
      username__nic: z.string().exactOptional(),
      username__iew: z.string().exactOptional(),
      username__niew: z.string().exactOptional(),
      username__isw: z.string().exactOptional(),
      username__nisw: z.string().exactOptional(),
      username__ie: z.string().exactOptional(),
      username__nie: z.string().exactOptional(),
      username__empty: z.string().exactOptional(),
      first_name__n: z.string().exactOptional(),
      first_name__ic: z.string().exactOptional(),
      first_name__nic: z.string().exactOptional(),
      first_name__iew: z.string().exactOptional(),
      first_name__niew: z.string().exactOptional(),
      first_name__isw: z.string().exactOptional(),
      first_name__nisw: z.string().exactOptional(),
      first_name__ie: z.string().exactOptional(),
      first_name__nie: z.string().exactOptional(),
      first_name__empty: z.string().exactOptional(),
      last_name__n: z.string().exactOptional(),
      last_name__ic: z.string().exactOptional(),
      last_name__nic: z.string().exactOptional(),
      last_name__iew: z.string().exactOptional(),
      last_name__niew: z.string().exactOptional(),
      last_name__isw: z.string().exactOptional(),
      last_name__nisw: z.string().exactOptional(),
      last_name__ie: z.string().exactOptional(),
      last_name__nie: z.string().exactOptional(),
      last_name__empty: z.string().exactOptional(),
      email__n: z.string().exactOptional(),
      email__ic: z.string().exactOptional(),
      email__nic: z.string().exactOptional(),
      email__iew: z.string().exactOptional(),
      email__niew: z.string().exactOptional(),
      email__isw: z.string().exactOptional(),
      email__nisw: z.string().exactOptional(),
      email__ie: z.string().exactOptional(),
      email__nie: z.string().exactOptional(),
      email__empty: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(UserSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersUsers = os
  .route({ method: 'POST', path: '/users/users/', tags: ['users'], successStatus: 201 })
  .input(WritableUserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUsers = os
  .route({ method: 'PUT', path: '/users/users/', tags: ['users'] })
  .input(WritableUserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsers = os
  .route({ method: 'DELETE', path: '/users/users/', tags: ['users'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUsers = os
  .route({ method: 'PATCH', path: '/users/users/', tags: ['users'] })
  .input(WritableUserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsersId = os
  .route({ method: 'GET', path: '/users/users/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUsersId = os
  .route({ method: 'PUT', path: '/users/users/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      date_joined: z.iso.datetime({ offset: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      email: z.email().max(254).exactOptional(),
      first_name: z.string().max(150).exactOptional(),
      groups: z
        .array(
          z
            .int()
            .meta({
              description:
                'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
            }),
        )
        .refine((val) => new Set(val).size === val.length)
        .meta({
          description:
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        })
        .exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description:
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        })
        .exactOptional(),
      is_staff: z
        .boolean()
        .meta({ description: 'Designates whether the user can log into this admin site.' })
        .exactOptional(),
      last_name: z.string().max(150).exactOptional(),
      password: z.string().min(1).max(128),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      username: z
        .string()
        .regex(/^[\w.@+-]+$/)
        .min(1)
        .max(150)
        .meta({
          description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
        }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsersId = os
  .route({ method: 'DELETE', path: '/users/users/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUsersId = os
  .route({ method: 'PATCH', path: '/users/users/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      date_joined: z.iso.datetime({ offset: true }).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      email: z.email().max(254).exactOptional(),
      first_name: z.string().max(150).exactOptional(),
      groups: z
        .array(
          z
            .int()
            .meta({
              description:
                'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
            }),
        )
        .refine((val) => new Set(val).size === val.length)
        .meta({
          description:
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        })
        .exactOptional(),
      is_active: z
        .boolean()
        .meta({
          description:
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
        })
        .exactOptional(),
      is_staff: z
        .boolean()
        .meta({ description: 'Designates whether the user can log into this admin site.' })
        .exactOptional(),
      last_name: z.string().max(150).exactOptional(),
      password: z.string().min(1).max(128),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      username: z
        .string()
        .regex(/^[\w.@+-]+$/)
        .min(1)
        .max(150)
        .meta({
          description: 'Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.',
        }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
