import { os } from '@orpc/server'
import * as z from 'zod'

export const postAdminReload = os
  .route({
    method: 'POST',
    path: '/admin/reload',
    tags: ['Admin'],
    description: 'restarts the app',
  })
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
