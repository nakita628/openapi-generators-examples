import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ListDistributionConfigurationsResponseSchema } from '../components'

export const postListDistributionConfigurations = os
  .route({
    method: 'POST',
    path: '/ListDistributionConfigurations',
    description: 'Returns a list of distribution configurations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('You can filter on <code>name</code> to streamline results.'),
    }),
  )
  .output(ListDistributionConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
