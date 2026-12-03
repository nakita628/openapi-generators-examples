import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRepositoriesOutputSchema, OrderEnumSchema, SortByEnumSchema } from '../components'

export const postXAmzTargetCodeCommit20150413ListRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
    description: 'Gets information about one or more repositories.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'sortBy?': type(SortByEnumSchema).and(
        type('unknown').describe(
          'The criteria used to sort the results of a list repositories operation.',
        ),
      ),
      'order?': type(OrderEnumSchema).and(
        type('unknown').describe(
          'The order in which to sort the results of a list repositories operation.',
        ),
      ),
    }),
  )
  .output(ListRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
