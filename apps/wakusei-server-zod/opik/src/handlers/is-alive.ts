import { os } from '@orpc/server'

export const getIsAlivePing = os
  .route({ method: 'GET', path: '/is-alive/ping' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIsAliveVer = os
  .route({ method: 'GET', path: '/is-alive/ver' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
