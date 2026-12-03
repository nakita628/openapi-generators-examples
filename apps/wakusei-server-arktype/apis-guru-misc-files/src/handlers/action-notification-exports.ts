import { os } from '@orpc/server'
import { type } from 'arktype'
import { ActionNotificationExportEntitySchema } from '../components'

export const postActionNotificationExports = os
  .route({
    method: 'POST',
    path: '/action_notification_exports',
    tags: ['action_notification_exports'],
    summary: 'Create Action Notification Export',
    description: 'Create Action Notification Export',
    successStatus: 201,
    successDescription: 'The ActionNotificationExports object.',
  })
  .output(ActionNotificationExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getActionNotificationExportsId = os
  .route({
    method: 'GET',
    path: '/action_notification_exports/{id}',
    tags: ['action_notification_exports'],
    summary: 'Show Action Notification Export',
    description: 'Show Action Notification Export',
    successDescription: 'The ActionNotificationExports object.',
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
  .output(ActionNotificationExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
