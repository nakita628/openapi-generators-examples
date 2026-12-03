import { os } from '@orpc/server'
import * as v from 'valibot'
import { InferenceCostSetRangeResponseSchema, InferenceCostSetResponseSchema } from '../components'

export const getInferenceCostTotal = os
  .route({
    method: 'GET',
    path: '/inferenceCost/total',
    summary: 'query for aggregated AI inference costs',
    description:
      'Returns a single aggregated InferenceCostSet covering the full requested window. Costs are broken down per model/namespace with blended and differentiated (input/output) cost-per-million-token rates under the chosen cost basis. Requires `INFERENCE_COST_ENABLED=true`.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      window: v.string(),
      costBasis: v.optional(v.optional(v.picklist(['allocation', 'usage']), 'allocation')),
      aggregate: v.optional(v.string()),
      accumulate: v.optional(v.picklist(['hour', 'day', 'week', 'month'])),
      filter: v.optional(v.string()),
    }),
  )
  .output(InferenceCostSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInferenceCostTimeseries = os
  .route({
    method: 'GET',
    path: '/inferenceCost/timeseries',
    summary: 'query for AI inference costs as a time series',
    description:
      'Returns one InferenceCostSet per time step within the requested window. The `accumulate` parameter is required and defines the step size. All other parameters are identical to `/inferenceCost/total`. Requires `INFERENCE_COST_ENABLED=true`.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      window: v.string(),
      accumulate: v.picklist(['hour', 'day', 'week', 'month']),
      costBasis: v.optional(v.optional(v.picklist(['allocation', 'usage']), 'allocation')),
      aggregate: v.optional(v.string()),
      filter: v.optional(v.string()),
    }),
  )
  .output(InferenceCostSetRangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
