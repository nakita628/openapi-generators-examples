import { os } from '@orpc/server'
import { type } from 'arktype'
import { OutliersRequestSchema, TimeSeriesOutliersResponseSchema } from '../components'

export const postOutlier = os
  .route({
    method: 'POST',
    path: '/outlier',
    tags: ['Insight-Driven Planning (Forecast & Optimization)'],
    summary: 'Get outlier',
    description:
      'Identify outliers (single and repetitive spikes, seasonality, masked outliers, trend and level jumps, amongst other topics) and use for cleansing of the history stream prior to forecast claculation. Depending on math model used, this approach often improves results dramatically, as it removes disturbances.',
    successDescription: 'Success',
  })
  .input(OutliersRequestSchema)
  .output(type(TimeSeriesOutliersResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
