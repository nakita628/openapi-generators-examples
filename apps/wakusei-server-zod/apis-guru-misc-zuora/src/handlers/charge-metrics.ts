import { os } from '@orpc/server'
import * as z from 'zod'

export const getChargeMetricsDataChargeMetrics = os
  .route({
    method: 'GET',
    path: '/charge-metrics/data/charge-metrics',
    tags: ['Charge Metrics'],
    summary: 'List charge metrics by time range',
    description:
      'Retrieves key charge metrics about rate plan charges that have changes in a specified time range.\n\nThe purpose of `fromTimestamp` and `toTimestamp` is to synchronize charge metrics data incrementally. \n',
  })
  .input(
    z.object({
      fromTimestamp: z.iso.datetime({ offset: true }),
      toTimestamp: z.iso.datetime({ offset: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChargeMetricsDataChargeMetricsDiscountAllocationDetail = os
  .route({
    method: 'GET',
    path: '/charge-metrics/data/charge-metrics-discount-allocation-detail',
    tags: ['Charge Metrics'],
    summary: 'List discount allocation details by time range',
    description:
      'Retrieves discount allocation details about rate plan charges that have changes in a specified time range.\n\nThe purpose of `fromTimestamp` and `toTimestamp` is to synchronize discount allocation details incrementally. \n',
  })
  .input(
    z.object({
      fromTimestamp: z.iso.datetime({ offset: true }),
      toTimestamp: z.iso.datetime({ offset: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
