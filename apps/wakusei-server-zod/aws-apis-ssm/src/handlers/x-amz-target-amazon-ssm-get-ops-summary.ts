import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetOpsSummaryResultSchema,
  OpsAggregatorListSchema,
  OpsFilterListSchema,
  OpsResultAttributeListSchema,
  ResourceDataSyncNameSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetOpsSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetOpsSummary',
    description:
      'View a summary of operations metadata (OpsData) based on specified filters and aggregators. OpsData can include information about Amazon Web Services Systems Manager OpsCenter operational workitems (OpsItems) as well as information about any Amazon Web Services resource or service configured to report OpsData to Amazon Web Services Systems Manager Explorer. ',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
