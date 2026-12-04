import { os } from '@orpc/server'
import * as v from 'valibot'

export const getContentPath = os
  .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
  .input(v.object({ path: v.pipe(v.string(), v.regex(/^(?!\/*api\/).*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
