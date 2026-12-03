import { os } from '@orpc/server'
import * as v from 'valibot'
import { DashboardChartSchema, DashboardCountSchema } from '../components'

export const getDashboardCharts = os
  .route({
    method: 'GET',
    path: '/dashboard/charts',
    tags: ['Miscellaneous'],
    description: 'returns chart data points to render on the dashboard.',
    successDescription: 'chart data points',
  })
  .output(v.partial(v.object({ data: DashboardChartSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardCounts = os
  .route({
    method: 'GET',
    path: '/dashboard/counts',
    tags: ['Miscellaneous'],
    description: 'returns stats counts to show on the dashboard',
    successDescription: 'stat counts',
  })
  .output(v.partial(v.object({ data: DashboardCountSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
