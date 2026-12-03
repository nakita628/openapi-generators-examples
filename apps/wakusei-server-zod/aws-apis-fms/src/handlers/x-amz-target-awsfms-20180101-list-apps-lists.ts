import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema, ListAppsListsResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListAppsLists = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
    description: 'Returns an array of <code>AppsListDataSummary</code> objects.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DefaultLists: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAppsListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
