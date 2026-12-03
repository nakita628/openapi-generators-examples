import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupUserEntitySchema } from '../components'

export const getGroupUsers = os
  .route({
    method: 'GET',
    path: '/group_users',
    tags: ['group_users'],
    summary: 'List Group Users',
    description: 'List Group Users',
    successDescription: 'A list of GroupUsers objects.',
  })
  .input(
    type({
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

export const postGroupUsers = os
  .route({
    method: 'POST',
    path: '/group_users',
    tags: ['group_users'],
    summary: 'Create Group User',
    description: 'Create Group User',
    successStatus: 201,
    successDescription: 'The GroupUsers object.',
  })
  .output(GroupUserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupUsersId = os
  .route({
    method: 'DELETE',
    path: '/group_users/{id}',
    tags: ['group_users'],
    summary: 'Delete Group User',
    description: 'Delete Group User',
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

export const patchGroupUsersId = os
  .route({
    method: 'PATCH',
    path: '/group_users/{id}',
    tags: ['group_users'],
    summary: 'Update Group User',
    description: 'Update Group User',
    successDescription: 'The GroupUsers object.',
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
  .output(GroupUserEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
