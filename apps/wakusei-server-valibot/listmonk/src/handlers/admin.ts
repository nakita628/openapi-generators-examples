import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAdminReload = os
  .route({
    method: 'POST',
    path: '/admin/reload',
    tags: ['Admin'],
    description: 'restarts the app',
  })
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
