import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSupport = os
  .route({ method: 'GET', path: '/support', tags: ['Health'], summary: 'Get-Support-Info' })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
