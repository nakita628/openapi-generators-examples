import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListWorkteamsResponseSchema,
  ListWorkteamsSortByOptionsSchema,
  SortOrderSchema,
  WorkteamNameSchema,
} from '../components'

export const postXAmzTargetSageMakerListWorkteams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListWorkteams',
    description:
      'Gets a list of private work teams that you have defined in a region. The list may be empty if no work team satisfies the filter specified in the <code>NameContains</code> parameter.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SortBy?': type(ListWorkteamsSortByOptionsSchema).and(
        type('unknown').describe(
          'The field to sort results by. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order for results. The default is <code>Ascending</code>.',
        ),
      ),
      'NameContains?': type(WorkteamNameSchema).and(
        type('unknown').describe(
          "A string in the work team's name. This filter returns only work teams whose name contains the specified string.",
        ),
      ),
    }),
  )
  .output(ListWorkteamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
