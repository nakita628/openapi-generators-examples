import { os } from '@orpc/server'
import { type } from 'arktype'
import { BundleNotificationEntitySchema } from '../components'

export const getBundleNotifications = os
  .route({
    method: 'GET',
    path: '/bundle_notifications',
    tags: ['bundle_notifications'],
    summary: 'List Bundle Notifications',
    description: 'List Bundle Notifications',
    successDescription: 'A list of BundleNotifications objects.',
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
      'bundle_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(BundleNotificationEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBundleNotifications = os
  .route({
    method: 'POST',
    path: '/bundle_notifications',
    tags: ['bundle_notifications'],
    summary: 'Create Bundle Notification',
    description: 'Create Bundle Notification',
    successStatus: 201,
    successDescription: 'The BundleNotifications object.',
  })
  .output(BundleNotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBundleNotificationsId = os
  .route({
    method: 'GET',
    path: '/bundle_notifications/{id}',
    tags: ['bundle_notifications'],
    summary: 'Show Bundle Notification',
    description: 'Show Bundle Notification',
    successDescription: 'The BundleNotifications object.',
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
  .output(BundleNotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBundleNotificationsId = os
  .route({
    method: 'DELETE',
    path: '/bundle_notifications/{id}',
    tags: ['bundle_notifications'],
    summary: 'Delete Bundle Notification',
    description: 'Delete Bundle Notification',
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

export const patchBundleNotificationsId = os
  .route({
    method: 'PATCH',
    path: '/bundle_notifications/{id}',
    tags: ['bundle_notifications'],
    summary: 'Update Bundle Notification',
    description: 'Update Bundle Notification',
    successDescription: 'The BundleNotifications object.',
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
  .output(BundleNotificationEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
