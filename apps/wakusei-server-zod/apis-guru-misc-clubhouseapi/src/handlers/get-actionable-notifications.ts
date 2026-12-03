import { os } from '@orpc/server'

export const getGetActionableNotifications = os
  .route({
    method: 'GET',
    path: '/get_actionable_notifications',
    summary: 'get actionable notifications (the bell again)',
    successDescription: 'Returns a list of actionable notifications.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
