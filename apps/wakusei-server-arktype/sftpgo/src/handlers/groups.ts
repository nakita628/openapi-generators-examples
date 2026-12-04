import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  GroupSchema,
  GroupUserSettingsSchema,
  VirtualFolderSchema,
} from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['groups'],
    summary: 'Get groups',
    description: 'Returns an array with one or more groups',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(GroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    tags: ['groups'],
    summary: 'Add group',
    description: 'Adds a new group',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'name?': type('string').describe('name is unique'),
      'description?': type('string').describe('optional description'),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('creation time as unix timestamp in milliseconds'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in milliseconds'),
      'user_settings?': GroupUserSettingsSchema,
      'virtual_folders?': type(VirtualFolderSchema)
        .array()
        .describe('mapping between virtual SFTPGo paths and folders'),
      'users?': type('string[]').describe('list of usernames associated with this group'),
      'admins?': type('string[]').describe('list of admins usernames associated with this group'),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsName = os
  .route({
    method: 'GET',
    path: '/groups/{name}',
    tags: ['groups'],
    summary: 'Find groups by name',
    description: 'Returns the group with the given name if it exists.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      name: type('string'),
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsName = os
  .route({
    method: 'PUT',
    path: '/groups/{name}',
    tags: ['groups'],
    summary: 'Update group',
    description: 'Updates an existing group',
    successDescription: 'successful operation',
  })
  .input(
    type({
      name: type('string'),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'description?': type('string').describe('optional description'),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('creation time as unix timestamp in milliseconds'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('last update time as unix timestamp in milliseconds'),
      'user_settings?': GroupUserSettingsSchema,
      'virtual_folders?': type(VirtualFolderSchema)
        .array()
        .describe('mapping between virtual SFTPGo paths and folders'),
      'users?': type('string[]').describe('list of usernames associated with this group'),
      'admins?': type('string[]').describe('list of admins usernames associated with this group'),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsName = os
  .route({
    method: 'DELETE',
    path: '/groups/{name}',
    tags: ['groups'],
    summary: 'Delete group',
    description:
      'Deletes an existing group. A group referenced by users or admins cannot be deleted, remove the references first',
    successDescription: 'successful operation',
  })
  .input(type({ name: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
