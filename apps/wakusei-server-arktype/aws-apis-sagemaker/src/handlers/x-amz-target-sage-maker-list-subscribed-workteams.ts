import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSubscribedWorkteamsResponseSchema, WorkteamNameSchema } from '../components'

export const postXAmzTargetSageMakerListSubscribedWorkteams = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListSubscribedWorkteams',
    description:
      'Gets a list of the work teams that you are subscribed to in the Amazon Web Services Marketplace. The list may be empty if no work team satisfies the filter specified in the <code>NameContains</code> parameter.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'NameContains?': type(WorkteamNameSchema).and(
        type('unknown').describe(
          'A string in the work team name. This filter returns only work teams whose name contains the specified string.',
        ),
      ),
    }),
  )
  .output(ListSubscribedWorkteamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
