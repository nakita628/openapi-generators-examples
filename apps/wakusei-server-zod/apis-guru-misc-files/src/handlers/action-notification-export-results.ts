import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      action_notification_export_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(ActionNotificationExportResultEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
