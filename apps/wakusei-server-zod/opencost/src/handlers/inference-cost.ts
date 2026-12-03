import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      window: z.string(),
      costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
      aggregate: z.string().exactOptional(),
      accumulate: z.enum(['hour', 'day', 'week', 'month']).exactOptional(),
      filter: z.string().exactOptional(),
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
    z.object({
      window: z.string(),
      accumulate: z.enum(['hour', 'day', 'week', 'month']),
      costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
      aggregate: z.string().exactOptional(),
      filter: z.string().exactOptional(),
    }),
  )
  .output(InferenceCostSetRangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
