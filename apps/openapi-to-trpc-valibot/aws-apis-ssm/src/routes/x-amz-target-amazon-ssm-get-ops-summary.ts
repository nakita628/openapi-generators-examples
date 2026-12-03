import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetOpsSummaryResultSchema,
  OpsAggregatorListSchema,
  OpsFilterListSchema,
  OpsResultAttributeListSchema,
  ResourceDataSyncNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetOpsSummaryRouter = t.router({
  postXAmzTargetAmazonSSMGetOpsSummary: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SyncName: v.intersect([
            ResourceDataSyncNameSchema,
            v.pipe(v.any(), v.description('Specify the name of a resource data sync to get.')),
          ]),
          Filters: v.intersect([
            OpsFilterListSchema,
            v.pipe(
              v.any(),
              v.description('Optional filters used to scope down the returned OpsData. '),
            ),
          ]),
          Aggregators: v.intersect([
            OpsAggregatorListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Optional aggregators that return counts of OpsData based on one or more expressions.',
              ),
            ),
          ]),
          ResultAttributes: v.intersect([
            OpsResultAttributeListSchema,
            v.pipe(v.any(), v.description('The OpsData data type to return.')),
          ]),
        }),
      ),
    )
    .output(GetOpsSummaryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
