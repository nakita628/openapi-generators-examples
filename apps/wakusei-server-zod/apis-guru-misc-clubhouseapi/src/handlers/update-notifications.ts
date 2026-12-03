import { os } from '@orpc/server'
import * as z from 'zod'

export const postUpdateNotifications = os
  .route({
    method: 'POST',
    path: '/update_notifications',
    summary: 'updates notification during signup.',
    successStatus: 201,
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
