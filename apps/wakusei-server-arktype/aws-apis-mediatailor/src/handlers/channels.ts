import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListChannelsResponseSchema } from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    description:
      'Retrieves information about the channels that are associated with the current AWS account.',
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
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
