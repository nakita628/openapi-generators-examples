import { os } from '@orpc/server'
import * as z from 'zod'
import { StatisticsSchema } from '../components'

export const getStatistics = os
  .route({
    method: 'GET',
    path: '/statistics',
    tags: ['Statistics'],
    summary: 'Fetch server Statistics',
  })
  .input(z.object({ from: z.iso.datetime({ offset: true }), to: z.iso.datetime({ offset: true }) }))
  .output(z.array(StatisticsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
