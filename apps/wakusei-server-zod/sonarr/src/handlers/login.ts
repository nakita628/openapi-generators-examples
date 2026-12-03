import { os } from '@orpc/server'
import * as z from 'zod'

export const getLoginSso = os
  .route({ method: 'GET', path: '/login/sso', tags: ['Authentication'] })
  .input(
    z.object({
      returnUrl: z.string().exactOptional(),
      rememberMe: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogin = os
  .route({ method: 'GET', path: '/login', tags: ['StaticResource'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogin = os
  .route({ method: 'POST', path: '/login', tags: ['Authentication'], successStatus: 201 })
  .input(z.object({ returnUrl: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
