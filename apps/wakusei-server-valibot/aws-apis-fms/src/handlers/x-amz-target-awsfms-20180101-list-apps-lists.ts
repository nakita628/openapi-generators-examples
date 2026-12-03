import { os } from '@orpc/server'
import * as v from 'valibot'
import { BooleanSchema, ListAppsListsResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListAppsLists = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
    description: 'Returns an array of <code>AppsListDataSummary</code> objects.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DefaultLists: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListAppsListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
