import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeGameSessionQueuesOutputSchema,
  GameSessionQueueNameOrArnListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionQueuesRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessionQueues: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Names: z
          .intersection(
            GameSessionQueueNameOrArnListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of queue names to retrieve information for. You can use either the queue ID or ARN value. To request settings for all queues, leave this parameter empty. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeGameSessionQueuesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
