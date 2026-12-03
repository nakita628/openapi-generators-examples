import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLogin = os
  .route({ method: 'GET', path: '/login', tags: ['StaticResource'] })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLogin = os
  .route({ method: 'POST', path: '/login', tags: ['Authentication'] })
  .input(type({ 'returnUrl?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
