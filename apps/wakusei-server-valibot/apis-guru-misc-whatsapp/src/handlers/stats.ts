import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStatsApp = os
  .route({ method: 'GET', path: '/stats/app', tags: ['Health'], summary: 'Get-App-Stats' })
  .input(v.object({ format: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDb = os
  .route({ method: 'GET', path: '/stats/db', tags: ['Health'], summary: 'Get-DB-Stats' })
  .input(v.object({ format: v.optional(v.string()) }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
