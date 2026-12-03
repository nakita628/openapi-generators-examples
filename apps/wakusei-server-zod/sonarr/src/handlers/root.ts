import { os } from '@orpc/server'
import * as z from 'zod'

export const get = os
  .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
  .input(z.object({ path: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPath = os
  .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
  .input(z.object({ path: z.string().regex(/^(?!(api|feed)\/).*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
