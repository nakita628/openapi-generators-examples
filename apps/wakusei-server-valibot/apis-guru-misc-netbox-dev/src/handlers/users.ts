import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      q: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(GroupSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersGroupsId = os
  .route({ method: 'PUT', path: '/users/groups/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      user_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersGroupsId = os
  .route({ method: 'DELETE', path: '/users/groups/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersGroupsId = os
  .route({ method: 'PATCH', path: '/users/groups/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      user_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersPermissions = os
  .route({ method: 'GET', path: '/users/permissions/', tags: ['users'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      enabled: v.optional(v.string()),
      object_types: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      user_id: v.optional(v.string()),
      user: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      object_types__n: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      user_id__n: v.optional(v.string()),
      user__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(ObjectPermissionSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersPermissionsId = os
  .route({ method: 'PUT', path: '/users/permissions/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      actions: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30))),
        v.description('The list of actions granted by this permission'),
      ),
      constraints: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description('Queryset filter matching the applicable objects of the selected type(s)'),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enabled: v.optional(v.boolean()),
      groups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      object_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      users: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersPermissionsId = os
  .route({ method: 'PATCH', path: '/users/permissions/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      actions: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30))),
        v.description('The list of actions granted by this permission'),
      ),
      constraints: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description('Queryset filter matching the applicable objects of the selected type(s)'),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      enabled: v.optional(v.boolean()),
      groups: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      object_types: v.pipe(
        v.array(v.string()),
        v.check((input) => new Set(input).size === input.length),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      users: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTokens = os
  .route({ method: 'GET', path: '/users/tokens/', tags: ['users'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      key: v.optional(v.string()),
      write_enabled: v.optional(v.string()),
      description: v.optional(v.string()),
      q: v.optional(v.string()),
      user_id: v.optional(v.string()),
      user: v.optional(v.string()),
      created: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      expires: v.optional(v.string()),
      expires__gte: v.optional(v.string()),
      expires__lte: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      key__n: v.optional(v.string()),
      key__ic: v.optional(v.string()),
      key__nic: v.optional(v.string()),
      key__iew: v.optional(v.string()),
      key__niew: v.optional(v.string()),
      key__isw: v.optional(v.string()),
      key__nisw: v.optional(v.string()),
      key__ie: v.optional(v.string()),
      key__nie: v.optional(v.string()),
      key__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      user_id__n: v.optional(v.string()),
      user__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(TokenSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersTokensId = os
  .route({ method: 'PUT', path: '/users/tokens/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      allowed_ips: v.optional(v.optional(v.array(IPNetworkSchema), [])),
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      key: v.optional(v.pipe(v.string(), v.codePoints(40))),
      last_used: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      user: v.pipe(v.number(), v.integer()),
      write_enabled: v.optional(
        v.pipe(v.boolean(), v.description('Permit create/update/delete operations using this key')),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersTokensId = os
  .route({ method: 'DELETE', path: '/users/tokens/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersTokensId = os
  .route({ method: 'PATCH', path: '/users/tokens/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      allowed_ips: v.optional(v.optional(v.array(IPNetworkSchema), [])),
      created: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      expires: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      key: v.optional(v.pipe(v.string(), v.codePoints(40))),
      last_used: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      user: v.pipe(v.number(), v.integer()),
      write_enabled: v.optional(
        v.pipe(v.boolean(), v.description('Permit create/update/delete operations using this key')),
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsers = os
  .route({ method: 'GET', path: '/users/users/', tags: ['users'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      username: v.optional(v.string()),
      first_name: v.optional(v.string()),
      last_name: v.optional(v.string()),
      email: v.optional(v.string()),
      is_staff: v.optional(v.string()),
      is_active: v.optional(v.string()),
      q: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      username__n: v.optional(v.string()),
      username__ic: v.optional(v.string()),
      username__nic: v.optional(v.string()),
      username__iew: v.optional(v.string()),
      username__niew: v.optional(v.string()),
      username__isw: v.optional(v.string()),
      username__nisw: v.optional(v.string()),
      username__ie: v.optional(v.string()),
      username__nie: v.optional(v.string()),
      username__empty: v.optional(v.string()),
      first_name__n: v.optional(v.string()),
      first_name__ic: v.optional(v.string()),
      first_name__nic: v.optional(v.string()),
      first_name__iew: v.optional(v.string()),
      first_name__niew: v.optional(v.string()),
      first_name__isw: v.optional(v.string()),
      first_name__nisw: v.optional(v.string()),
      first_name__ie: v.optional(v.string()),
      first_name__nie: v.optional(v.string()),
      first_name__empty: v.optional(v.string()),
      last_name__n: v.optional(v.string()),
      last_name__ic: v.optional(v.string()),
      last_name__nic: v.optional(v.string()),
      last_name__iew: v.optional(v.string()),
      last_name__niew: v.optional(v.string()),
      last_name__isw: v.optional(v.string()),
      last_name__nisw: v.optional(v.string()),
      last_name__ie: v.optional(v.string()),
      last_name__nie: v.optional(v.string()),
      last_name__empty: v.optional(v.string()),
      email__n: v.optional(v.string()),
      email__ic: v.optional(v.string()),
      email__nic: v.optional(v.string()),
      email__iew: v.optional(v.string()),
      email__niew: v.optional(v.string()),
      email__isw: v.optional(v.string()),
      email__nisw: v.optional(v.string()),
      email__ie: v.optional(v.string()),
      email__nie: v.optional(v.string()),
      email__empty: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(UserSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUsersId = os
  .route({ method: 'PUT', path: '/users/users/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date_joined: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
      groups: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        ),
      ),
      is_active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          ),
        ),
      ),
      is_staff: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Designates whether the user can log into this admin site.'),
        ),
      ),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
      password: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      username: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
        v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsersId = os
  .route({ method: 'DELETE', path: '/users/users/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUsersId = os
  .route({ method: 'PATCH', path: '/users/users/{id}/', tags: ['users'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date_joined: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
      first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
      groups: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
          ),
        ),
      ),
      is_active: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
          ),
        ),
      ),
      is_staff: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Designates whether the user can log into this admin site.'),
        ),
      ),
      last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(150))),
      password: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      username: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w.@+-]+$/), v.minCodePoints(1), v.maxCodePoints(150)),
        v.description('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
