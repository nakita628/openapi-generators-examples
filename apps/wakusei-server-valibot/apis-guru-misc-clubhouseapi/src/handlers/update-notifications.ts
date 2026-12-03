import { os } from '@orpc/server'
import * as v from 'valibot'

export const postUpdateNotifications = os
  .route({
    method: 'POST',
    path: '/update_notifications',
    summary: 'updates notification during signup.',
    successStatus: 201,
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
