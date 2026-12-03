import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSupport = os
  .route({ method: 'GET', path: '/support', tags: ['Health'], summary: 'Get-Support-Info' })
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
