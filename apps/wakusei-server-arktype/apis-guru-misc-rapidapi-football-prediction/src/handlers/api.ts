import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV2ListFederations = os
  .route({
    method: 'GET',
    path: '/api/v2/list-federations',
    description: 'Returns an array of all the available federations.',
    successDescription: 'Static response, shows available federations.',
  })
  .output(type({ 'data?': 'string[]' }))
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
    type({ 'data?': type({ 'all?': 'string[]', 'allowed_for_your_subscription?': 'string[]' }) }),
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
    type({
      'data?': type({
        'accuracy?': type({
          'last_14_days?': 'number',
          'last_30_days?': 'number',
          'last_7_days?': 'number',
          'yesterday?': 'number',
        }),
        'details?': type({
          'last_14_days?': type({
            'lost?': 'number.integer',
            'pending?': 'number.integer',
            'postponed?': 'number.integer',
            'total?': 'number.integer',
            'won?': 'number.integer',
          }),
          'last_30_days?': type({
            'lost?': 'number.integer',
            'pending?': 'number.integer',
            'postponed?': 'number.integer',
            'total?': 'number.integer',
            'won?': 'number.integer',
          }),
          'last_7_days?': type({
            'lost?': 'number.integer',
            'pending?': 'number.integer',
            'postponed?': 'number.integer',
            'total?': 'number.integer',
            'won?': 'number.integer',
          }),
          'yesterday?': type({
            'lost?': 'number.integer',
            'pending?': 'number.integer',
            'postponed?': 'number.integer',
            'total?': 'number.integer',
            'won?': 'number.integer',
          }),
        }),
        'market?': 'string',
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': type(type({})).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
