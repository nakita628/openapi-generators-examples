import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAdminReload = os
  .route({
    method: 'POST',
    path: '/admin/reload',
    tags: ['Admin'],
    description: 'restarts the app',
  })
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
