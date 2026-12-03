import { os } from '@orpc/server'
import { type } from 'arktype'
import { NotificationEntitySchema } from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    tags: ['notifications'],
    summary: 'List Notifications',
    description: 'List Notifications',
    successDescription: 'A list of Notifications objects.',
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
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'path?': type('string'),
      'include_ancestors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(NotificationEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotifications = os
  .route({
    method: 'POST',
    path: '/notifications',
    tags: ['notifications'],
    summary: 'Create Notification',
    description: 'Create Notification',
    successStatus: 201,
    successDescription: 'The Notifications object.',
  })
  .output(NotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsId = os
  .route({
    method: 'GET',
    path: '/notifications/{id}',
    tags: ['notifications'],
    summary: 'Show Notification',
    description: 'Show Notification',
    successDescription: 'The Notifications object.',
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
  .output(NotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNotificationsId = os
  .route({
    method: 'DELETE',
    path: '/notifications/{id}',
    tags: ['notifications'],
    summary: 'Delete Notification',
    description: 'Delete Notification',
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

export const patchNotificationsId = os
  .route({
    method: 'PATCH',
    path: '/notifications/{id}',
    tags: ['notifications'],
    summary: 'Update Notification',
    description: 'Update Notification',
    successDescription: 'The Notifications object.',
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
  .output(NotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
