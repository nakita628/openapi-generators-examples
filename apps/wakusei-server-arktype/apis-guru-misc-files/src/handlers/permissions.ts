import { os } from '@orpc/server'
import { type } from 'arktype'
import { PermissionEntitySchema } from '../components'

export const getPermissions = os
  .route({
    method: 'GET',
    path: '/permissions',
    tags: ['permissions'],
    summary: 'List Permissions',
    description: 'List Permissions',
    successDescription: 'A list of Permissions objects.',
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
      'path?': type('string'),
      'group_id?': type('string'),
      'user_id?': type('string'),
      'include_groups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(PermissionEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPermissions = os
  .route({
    method: 'POST',
    path: '/permissions',
    tags: ['permissions'],
    summary: 'Create Permission',
    description: 'Create Permission',
    successStatus: 201,
    successDescription: 'The Permissions object.',
  })
  .output(PermissionEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePermissionsId = os
  .route({
    method: 'DELETE',
    path: '/permissions/{id}',
    tags: ['permissions'],
    summary: 'Delete Permission',
    description: 'Delete Permission',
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
