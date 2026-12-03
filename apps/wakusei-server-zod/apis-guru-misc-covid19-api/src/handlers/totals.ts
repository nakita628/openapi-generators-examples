import { os } from '@orpc/server'
import * as z from 'zod'

export const getTotals = os
  .route({
    method: 'GET',
    path: '/totals',
    tags: ['Totals'],
    summary: 'getLatestTotals',
    description: 'Get latest data for whole world.',
    successDescription: 'Latest data about COVID-19 for whole world',
  })
  .input(z.object({ format: z.enum(['json', 'xml']).default('json').exactOptional() }))
  .output(
    z.array(
      z.object({
        confirmed: z.int().exactOptional(),
        critical: z.int().exactOptional(),
        deaths: z.int().exactOptional(),
        lastChange: z.iso.datetime({ offset: true }).exactOptional(),
        lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
        recovered: z.int().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
