import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFeaturesFeatureId = os
  .route({
    method: 'GET',
    path: '/features/{featureId}',
    tags: ['feature'],
    summary: 'Get a feature by its featureId',
    description: 'Get information about the geographical feature with the specified featureId.',
    successDescription:
      'Information about the feature with the specified featureId (XML format only)',
  })
  .input(
    type({
      featureId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
