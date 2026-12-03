import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFeature = os
  .route({
    method: 'GET',
    path: '/feature',
    tags: ['Feature'],
    summary: 'Feature Collection',
    description: 'Return a collection of Feature.',
  })
  .input(
    type({
      'type?': type('string'),
      'date?': type('string').and(/date/),
      'start?': type('string').and(/date/),
      'end?': type('string').and(/date/),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeatureFeatureId = os
  .route({
    method: 'GET',
    path: '/feature/{featureId}',
    tags: ['Feature'],
    summary: 'Feature Detail',
    description: 'Return the content of the selected feature.',
  })
  .input(type({ featureId: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
