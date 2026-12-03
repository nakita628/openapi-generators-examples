import { os } from '@orpc/server'
import { type } from 'arktype'
import { ActionNotificationExportResultEntitySchema } from '../components'

export const getActionNotificationExportResults = os
  .route({
    method: 'GET',
    path: '/action_notification_export_results',
    tags: ['action_notification_export_results'],
    summary: 'List Action Notification Export Results',
    description: 'List Action Notification Export Results',
    successDescription: 'A list of ActionNotificationExportResults objects.',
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
      action_notification_export_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(ActionNotificationExportResultEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
