import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(NotificationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
