import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GroupEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  UserEntitySchema,
} from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['groups'],
    summary: 'List Groups',
    description: 'List Groups',
    successDescription: 'A list of Groups objects.',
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
    }),
  )
  .output(type(GroupEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    tags: ['groups'],
    summary: 'Create Group',
    description: 'Create Group',
    successStatus: 201,
    successDescription: 'The Groups object.',
  })
  .output(GroupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdMembershipsUserId = os
  .route({
    method: 'DELETE',
    path: '/groups/{group_id}/memberships/{user_id}',
    tags: ['groups'],
    summary: 'Delete Group User',
    description: 'Delete Group User',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsGroupIdMembershipsUserId = os
  .route({
    method: 'PATCH',
    path: '/groups/{group_id}/memberships/{user_id}',
    tags: ['groups'],
    summary: 'Update Group User',
    description: 'Update Group User',
    successDescription: 'The GroupUsers object.',
  })
  .input(
    type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(GroupUserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdPermissions = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/permissions',
    tags: ['groups'],
    summary: 'List Permissions',
    description: 'List Permissions',
    successDescription: 'A list of Permissions objects.',
  })
  .input(
    type({
      group_id: type('string'),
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
      'user_id?': type('string'),
      'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PermissionEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdUsers = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/users',
    tags: ['groups'],
    summary: 'List Group Users',
    description: 'List Group Users',
    successDescription: 'A list of GroupUsers objects.',
  })
  .input(
    type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'user_id?': type('string')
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
  .output(type(GroupUserEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdUsers = os
  .route({
    method: 'POST',
    path: '/groups/{group_id}/users',
    tags: ['groups'],
    summary: 'Create User',
    description: 'Create User',
    successStatus: 201,
    successDescription: 'The Users object.',
  })
  .input(
    type({
      group_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(UserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsId = os
  .route({
    method: 'GET',
    path: '/groups/{id}',
    tags: ['groups'],
    summary: 'Show Group',
    description: 'Show Group',
    successDescription: 'The Groups object.',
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
  .output(GroupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsId = os
  .route({
    method: 'DELETE',
    path: '/groups/{id}',
    tags: ['groups'],
    summary: 'Delete Group',
    description: 'Delete Group',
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

export const patchGroupsId = os
  .route({
    method: 'PATCH',
    path: '/groups/{id}',
    tags: ['groups'],
    summary: 'Update Group',
    description: 'Update Group',
    successDescription: 'The Groups object.',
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
  .output(GroupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
