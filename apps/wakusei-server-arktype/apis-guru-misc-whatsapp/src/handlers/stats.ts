import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStatsApp = os
  .route({ method: 'GET', path: '/stats/app', tags: ['Health'], summary: 'Get-App-Stats' })
  .input(type({ 'format?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDb = os
  .route({ method: 'GET', path: '/stats/db', tags: ['Health'], summary: 'Get-DB-Stats' })
  .input(type({ 'format?': type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
