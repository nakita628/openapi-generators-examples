import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      NameContains: z
        .intersection(
          WorkteamNameSchema,
          z
            .any()
            .meta({
              description:
                'A string in the work team name. This filter returns only work teams whose name contains the specified string.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSubscribedWorkteamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
