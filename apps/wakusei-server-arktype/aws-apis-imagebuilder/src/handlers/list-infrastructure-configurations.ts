import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, ListInfrastructureConfigurationsResponseSchema } from '../components'

export const postListInfrastructureConfigurations = os
  .route({
    method: 'POST',
    path: '/ListInfrastructureConfigurations',
    description: 'Returns a list of infrastructure configurations.',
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
  .output(ListInfrastructureConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
