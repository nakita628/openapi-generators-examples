import { os } from '@orpc/server'
import * as z from 'zod'

export const getLogin = os
  .route({ method: 'GET', path: '/login', tags: ['StaticResource'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogin = os
  .route({ method: 'POST', path: '/login', tags: ['Authentication'] })
  .input(z.object({ returnUrl: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
