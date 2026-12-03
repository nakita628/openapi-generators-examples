import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SortBy: z
        .intersection(
          ListWorkteamsSortByOptionsSchema,
          z
            .any()
            .meta({
              description:
                'The field to sort results by. The default is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description: 'The sort order for results. The default is <code>Ascending</code>.',
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          WorkteamNameSchema,
          z
            .any()
            .meta({
              description:
                "A string in the work team's name. This filter returns only work teams whose name contains the specified string.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListWorkteamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
