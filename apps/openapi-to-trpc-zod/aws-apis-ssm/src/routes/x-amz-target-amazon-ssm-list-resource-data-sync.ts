import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResourceDataSyncResultSchema, ResourceDataSyncTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMListResourceDataSync: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
