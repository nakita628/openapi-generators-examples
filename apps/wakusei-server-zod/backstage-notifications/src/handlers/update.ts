import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationSchema, UpdateNotificationsRequestSchema } from '../components'

export const postUpdate = os
  .route({
    method: 'POST',
    path: '/update',
    description: 'Deprecated alias for `POST /notifications/update`.',
    deprecated: true,
    successDescription: 'The notifications that were updated.',
  })
  .input(UpdateNotificationsRequestSchema)
  .output(z.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
