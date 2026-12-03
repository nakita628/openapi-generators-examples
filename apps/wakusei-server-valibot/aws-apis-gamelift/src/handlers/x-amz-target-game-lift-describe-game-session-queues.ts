import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeGameSessionQueuesOutputSchema,
  GameSessionQueueNameOrArnListSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeGameSessionQueues = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeGameSessionQueues',
    description:
      '<p>Retrieves the properties for one or more game session queues. When requesting multiple queues, use the pagination parameters to retrieve results as a set of sequential pages. When specifying a list of queues, objects are returned only for queues that currently exist in the Region.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/queues-console.html"> View Your Queues</a> </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Names: v.optional(
        v.intersect([
          GameSessionQueueNameOrArnListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeGameSessionQueuesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
