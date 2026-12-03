import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SyncName: z
          .intersection(
            ResourceDataSyncNameSchema,
            z.any().meta({ description: 'Specify the name of a resource data sync to get.' }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            OpsFilterListSchema,
            z
              .any()
              .meta({ description: 'Optional filters used to scope down the returned OpsData. ' }),
          )
          .exactOptional(),
        Aggregators: z
          .intersection(
            OpsAggregatorListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional aggregators that return counts of OpsData based on one or more expressions.',
              }),
          )
          .exactOptional(),
        ResultAttributes: z
          .intersection(
            OpsResultAttributeListSchema,
            z.any().meta({ description: 'The OpsData data type to return.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetOpsSummaryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
