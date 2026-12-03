import { os } from '@orpc/server'
import * as z from 'zod'
import { ListResourceDataSyncResultSchema, ResourceDataSyncTypeSchema } from '../components'

export const postXAmzTargetAmazonSSMListResourceDataSync = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListResourceDataSync',
    description:
      '<p>Lists your resource data sync configurations. Includes information about the last time a sync attempted to start, the last sync status, and the last time a sync successfully completed.</p> <p>The number of sync configurations might be too large to return using a single call to <code>ListResourceDataSync</code>. You can limit the number of sync configurations returned by using the <code>MaxResults</code> parameter. To determine whether there are more sync configurations to list, check the value of <code>NextToken</code> in the output. If there are more sync configurations to list, you can request them by specifying the <code>NextToken</code> returned in the call to the parameter of a subsequent call. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SyncType: z
        .intersection(
          ResourceDataSyncTypeSchema,
          z
            .any()
            .meta({
              description:
                'View a list of resource data syncs according to the sync type. Specify <code>SyncToDestination</code> to view resource data syncs that synchronize data to an Amazon S3 bucket. Specify <code>SyncFromSource</code> to view resource data syncs from Organizations or from multiple Amazon Web Services Regions.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListResourceDataSyncResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
