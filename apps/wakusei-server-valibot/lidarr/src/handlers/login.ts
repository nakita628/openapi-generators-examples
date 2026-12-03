import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLogin = os
  .route({ method: 'GET', path: '/login', tags: ['StaticResource'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogin = os
  .route({ method: 'POST', path: '/login', tags: ['Authentication'] })
  .input(v.object({ returnUrl: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
