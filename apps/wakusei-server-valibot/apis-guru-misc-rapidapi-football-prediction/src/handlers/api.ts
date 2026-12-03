import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV2ListFederations = os
  .route({
    method: 'GET',
    path: '/api/v2/list-federations',
    description: 'Returns an array of all the available federations.',
    successDescription: 'Static response, shows available federations.',
  })
  .output(v.partial(v.object({ data: v.array(v.string()) })))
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
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            all: v.array(v.string()),
            allowed_for_your_subscription: v.array(v.string()),
          }),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            accuracy: v.partial(
              v.object({
                last_14_days: v.number(),
                last_30_days: v.number(),
                last_7_days: v.number(),
                yesterday: v.number(),
              }),
            ),
            details: v.partial(
              v.object({
                last_14_days: v.partial(
                  v.object({
                    lost: v.pipe(v.number(), v.integer()),
                    pending: v.pipe(v.number(), v.integer()),
                    postponed: v.pipe(v.number(), v.integer()),
                    total: v.pipe(v.number(), v.integer()),
                    won: v.pipe(v.number(), v.integer()),
                  }),
                ),
                last_30_days: v.partial(
                  v.object({
                    lost: v.pipe(v.number(), v.integer()),
                    pending: v.pipe(v.number(), v.integer()),
                    postponed: v.pipe(v.number(), v.integer()),
                    total: v.pipe(v.number(), v.integer()),
                    won: v.pipe(v.number(), v.integer()),
                  }),
                ),
                last_7_days: v.partial(
                  v.object({
                    lost: v.pipe(v.number(), v.integer()),
                    pending: v.pipe(v.number(), v.integer()),
                    postponed: v.pipe(v.number(), v.integer()),
                    total: v.pipe(v.number(), v.integer()),
                    won: v.pipe(v.number(), v.integer()),
                  }),
                ),
                yesterday: v.partial(
                  v.object({
                    lost: v.pipe(v.number(), v.integer()),
                    pending: v.pipe(v.number(), v.integer()),
                    postponed: v.pipe(v.number(), v.integer()),
                    total: v.pipe(v.number(), v.integer()),
                    won: v.pipe(v.number(), v.integer()),
                  }),
                ),
              }),
            ),
            market: v.string(),
          }),
        ),
      }),
    ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(v.object({})) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
