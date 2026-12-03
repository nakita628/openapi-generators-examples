import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResourceDataSyncResultSchema, ResourceDataSyncTypeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListResourceDataSyncRouter = t.router({
  postXAmzTargetAmazonSSMListResourceDataSync: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SyncType: v.intersect([
            ResourceDataSyncTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'View a list of resource data syncs according to the sync type. Specify <code>SyncToDestination</code> to view resource data syncs that synchronize data to an Amazon S3 bucket. Specify <code>SyncFromSource</code> to view resource data syncs from Organizations or from multiple Amazon Web Services Regions.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListResourceDataSyncResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
