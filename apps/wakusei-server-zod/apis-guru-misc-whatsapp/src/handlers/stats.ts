import { os } from '@orpc/server'
import * as z from 'zod'

export const getStatsApp = os
  .route({ method: 'GET', path: '/stats/app', tags: ['Health'], summary: 'Get-App-Stats' })
  .input(z.object({ format: z.string().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsDb = os
  .route({ method: 'GET', path: '/stats/db', tags: ['Health'], summary: 'Get-DB-Stats' })
  .input(z.object({ format: z.string().exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
