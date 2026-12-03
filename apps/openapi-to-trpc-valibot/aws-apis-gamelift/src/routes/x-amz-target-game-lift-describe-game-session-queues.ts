import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeGameSessionQueuesOutputSchema,
  GameSessionQueueNameOrArnListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionQueuesRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessionQueues: t.procedure
    .input(
      v.partial(
        v.object({
          Limit: v.string(),
          NextToken: v.string(),
          Names: v.intersect([
            GameSessionQueueNameOrArnListSchema,
            v.pipe(
              v.any(),
              v.description(
                'A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeGameSessionQueuesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
