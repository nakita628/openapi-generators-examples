import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('string'),
      'name?': type('string'),
      'q?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(GroupSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersGroupsId = os
  .route({ method: 'PUT', path: '/users/groups/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'display?': type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      'url?': type('string.url'),
      'user_count?': type('number.integer'),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersGroupsId = os
  .route({ method: 'DELETE', path: '/users/groups/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersGroupsId = os
  .route({ method: 'PATCH', path: '/users/groups/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'display?': type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
      'url?': type('string.url'),
      'user_count?': type('number.integer'),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersPermissions = os
  .route({ method: 'GET', path: '/users/permissions/', tags: ['users'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'enabled?': type('string'),
      'object_types?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'user_id?': type('string'),
      'user?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'object_types__n?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'user_id__n?': type('string'),
      'user__n?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ObjectPermissionSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersPermissionsId = os
  .route({ method: 'PUT', path: '/users/permissions/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      actions: type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
      )
        .array()
        .describe('The list of actions granted by this permission'),
      'constraints?': type(type({}))
        .or('null')
        .describe('Queryset filter matching the applicable objects of the selected type(s)'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      object_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'url?': type('string.url'),
      'users?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersPermissionsId = os
  .route({ method: 'PATCH', path: '/users/permissions/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      actions: type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
      )
        .array()
        .describe('The list of actions granted by this permission'),
      'constraints?': type(type({}))
        .or('null')
        .describe('Queryset filter matching the applicable objects of the selected type(s)'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'groups?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      object_types: type('string[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'url?': type('string.url'),
      'users?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
    }),
  )
  .output(ObjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersTokens = os
  .route({ method: 'GET', path: '/users/tokens/', tags: ['users'] })
  .input(
    type({
      'id?': type('string'),
      'key?': type('string'),
      'write_enabled?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'user_id?': type('string'),
      'user?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'expires?': type('string'),
      'expires__gte?': type('string'),
      'expires__lte?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'key__n?': type('string'),
      'key__ic?': type('string'),
      'key__nic?': type('string'),
      'key__iew?': type('string'),
      'key__niew?': type('string'),
      'key__isw?': type('string'),
      'key__nisw?': type('string'),
      'key__ie?': type('string'),
      'key__nie?': type('string'),
      'key__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'user_id__n?': type('string'),
      'user__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TokenSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersTokensId = os
  .route({ method: 'PUT', path: '/users/tokens/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowed_ips?': type(IPNetworkSchema).array(),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'expires?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'key?': type('string').narrow(
        (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
      ),
      'last_used?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'url?': type('string.url'),
      user: type('number.integer'),
      'write_enabled?': type('boolean').describe(
        'Permit create/update/delete operations using this key',
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersTokensId = os
  .route({ method: 'DELETE', path: '/users/tokens/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersTokensId = os
  .route({ method: 'PATCH', path: '/users/tokens/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowed_ips?': type(IPNetworkSchema).array(),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'expires?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'key?': type('string').narrow(
        (data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'),
      ),
      'last_used?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'url?': type('string.url'),
      user: type('number.integer'),
      'write_enabled?': type('boolean').describe(
        'Permit create/update/delete operations using this key',
      ),
    }),
  )
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUsers = os
  .route({ method: 'GET', path: '/users/users/', tags: ['users'] })
  .input(
    type({
      'id?': type('string'),
      'username?': type('string'),
      'first_name?': type('string'),
      'last_name?': type('string'),
      'email?': type('string'),
      'is_staff?': type('string'),
      'is_active?': type('string'),
      'q?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'username__n?': type('string'),
      'username__ic?': type('string'),
      'username__nic?': type('string'),
      'username__iew?': type('string'),
      'username__niew?': type('string'),
      'username__isw?': type('string'),
      'username__nisw?': type('string'),
      'username__ie?': type('string'),
      'username__nie?': type('string'),
      'username__empty?': type('string'),
      'first_name__n?': type('string'),
      'first_name__ic?': type('string'),
      'first_name__nic?': type('string'),
      'first_name__iew?': type('string'),
      'first_name__niew?': type('string'),
      'first_name__isw?': type('string'),
      'first_name__nisw?': type('string'),
      'first_name__ie?': type('string'),
      'first_name__nie?': type('string'),
      'first_name__empty?': type('string'),
      'last_name__n?': type('string'),
      'last_name__ic?': type('string'),
      'last_name__nic?': type('string'),
      'last_name__iew?': type('string'),
      'last_name__niew?': type('string'),
      'last_name__isw?': type('string'),
      'last_name__nisw?': type('string'),
      'last_name__ie?': type('string'),
      'last_name__nie?': type('string'),
      'last_name__empty?': type('string'),
      'email__n?': type('string'),
      'email__ic?': type('string'),
      'email__nic?': type('string'),
      'email__iew?': type('string'),
      'email__niew?': type('string'),
      'email__isw?': type('string'),
      'email__nisw?': type('string'),
      'email__ie?': type('string'),
      'email__nie?': type('string'),
      'email__empty?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(UserSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUsersId = os
  .route({ method: 'PUT', path: '/users/users/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_joined?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display?': type('string'),
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'first_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
      'groups?': type(
        type('number.integer').describe(
          'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        ),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        ),
      'is_active?': type('boolean').describe(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
      'is_staff?': type('boolean').describe(
        'Designates whether the user can log into this admin site.',
      ),
      'last_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
      password: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'url?': type('string.url'),
      username: type('string')
        .and(/^[\w.@+-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
        .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUsersId = os
  .route({ method: 'DELETE', path: '/users/users/{id}/', tags: ['users'], successStatus: 204 })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersUsersId = os
  .route({ method: 'PATCH', path: '/users/users/{id}/', tags: ['users'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date_joined?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'display?': type('string'),
      'email?': type('string.email').narrow(
        (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
      ),
      'first_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
      'groups?': type(
        type('number.integer').describe(
          'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        ),
      )
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(
          'The groups this user belongs to. A user will get all permissions granted to each of their groups.',
        ),
      'is_active?': type('boolean').describe(
        'Designates whether this user should be treated as active. Unselect this instead of deleting accounts.',
      ),
      'is_staff?': type('boolean').describe(
        'Designates whether the user can log into this admin site.',
      ),
      'last_name?': type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
      password: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'url?': type('string.url'),
      username: type('string')
        .and(/^[\w.@+-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
        .describe('Required. 150 characters or fewer. Letters, digits and @/./+/-/_ only.'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
