import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortBy: v.optional(
        v.intersect([
          ListWorkteamsSortByOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The field to sort results by. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          WorkteamNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "A string in the work team's name. This filter returns only work teams whose name contains the specified string.",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListWorkteamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
