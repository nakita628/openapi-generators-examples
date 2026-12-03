import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ActionNotificationExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
