import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSourceLocationsResponseSchema } from '../components'

export const getSourceLocations = os
  .route({
    method: 'GET',
    path: '/sourceLocations',
    description:
      'Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListSourceLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
