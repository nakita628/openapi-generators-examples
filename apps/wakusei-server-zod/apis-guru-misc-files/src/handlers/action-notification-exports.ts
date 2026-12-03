import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ActionNotificationExportEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
