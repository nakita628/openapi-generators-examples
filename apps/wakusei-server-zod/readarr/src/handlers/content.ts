import { os } from '@orpc/server'
import * as z from 'zod'

export const getContentPath = os
  .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
  .input(z.object({ path: z.string().regex(/^(?!\/*api\/).*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
