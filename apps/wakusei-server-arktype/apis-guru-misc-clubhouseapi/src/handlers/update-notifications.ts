import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUpdateNotifications = os
  .route({
    method: 'POST',
    path: '/update_notifications',
    summary: 'updates notification during signup.',
    successStatus: 201,
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
