import { os } from '@orpc/server'
import * as z from 'zod'
import { DashboardChartSchema, DashboardCountSchema } from '../components'

export const getDashboardCharts = os
  .route({
    method: 'GET',
    path: '/dashboard/charts',
    tags: ['Miscellaneous'],
    description: 'returns chart data points to render on the dashboard.',
    successDescription: 'chart data points',
  })
  .output(z.object({ data: DashboardChartSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardCounts = os
  .route({
    method: 'GET',
    path: '/dashboard/counts',
    tags: ['Miscellaneous'],
    description: 'returns stats counts to show on the dashboard',
    successDescription: 'stat counts',
  })
  .output(z.object({ data: DashboardCountSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
