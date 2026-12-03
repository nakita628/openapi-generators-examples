import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiV2ListFederations = os
  .route({
    method: 'GET',
    path: '/api/v2/list-federations',
    description: 'Returns an array of all the available federations.',
    successDescription: 'Static response, shows available federations.',
  })
  .output(z.object({ data: z.array(z.string()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ListMarkets = os
  .route({
    method: 'GET',
    path: '/api/v2/list-markets',
    description: 'Returns an array of all the supported prediction markets',
    successDescription:
      'Static response, shows available markets for the current subscription and all available markets in general.',
  })
  .output(
    z.object({
      data: z
        .object({
          all: z.array(z.string()).exactOptional(),
          allowed_for_your_subscription: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PerformanceStats = os
  .route({
    method: 'GET',
    path: '/api/v2/performance-stats',
    description: 'Returns predictions accuracy in the last 1, 7, 14, 30 days.',
    successDescription:
      'Good request, returns object that contains accuracy and other datails about predictions.',
  })
  .output(
    z.object({
      data: z
        .object({
          accuracy: z
            .object({
              last_14_days: z.number().exactOptional(),
              last_30_days: z.number().exactOptional(),
              last_7_days: z.number().exactOptional(),
              yesterday: z.number().exactOptional(),
            })
            .exactOptional(),
          details: z
            .object({
              last_14_days: z
                .object({
                  lost: z.int().exactOptional(),
                  pending: z.int().exactOptional(),
                  postponed: z.int().exactOptional(),
                  total: z.int().exactOptional(),
                  won: z.int().exactOptional(),
                })
                .exactOptional(),
              last_30_days: z
                .object({
                  lost: z.int().exactOptional(),
                  pending: z.int().exactOptional(),
                  postponed: z.int().exactOptional(),
                  total: z.int().exactOptional(),
                  won: z.int().exactOptional(),
                })
                .exactOptional(),
              last_7_days: z
                .object({
                  lost: z.int().exactOptional(),
                  pending: z.int().exactOptional(),
                  postponed: z.int().exactOptional(),
                  total: z.int().exactOptional(),
                  won: z.int().exactOptional(),
                })
                .exactOptional(),
              yesterday: z
                .object({
                  lost: z.int().exactOptional(),
                  pending: z.int().exactOptional(),
                  postponed: z.int().exactOptional(),
                  total: z.int().exactOptional(),
                  won: z.int().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          market: z.string().exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Predictions = os
  .route({
    method: 'GET',
    path: '/api/v2/predictions',
    description:
      'This endpoint returns by default the next non-expired football predictions. URL parameters can be specified to show specific date in the past or future or to filter by federation and prediction market name.',
    successDescription:
      'Good request, returns object that contains data array with all predictions.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2PredictionsId = os
  .route({
    method: 'GET',
    path: '/api/v2/predictions/{id}',
    description: 'Returns all predictions available for a match id.',
    successDescription:
      'Good request, returns object that contains all the predictions for a certain event.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: z.array(z.object({})).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
