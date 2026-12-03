import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SyncName: v.optional(
        v.intersect([
          ResourceDataSyncNameSchema,
          v.pipe(v.any(), v.description('Specify the name of a resource data sync to get.')),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          OpsFilterListSchema,
          v.pipe(
            v.any(),
            v.description('Optional filters used to scope down the returned OpsData. '),
          ),
        ]),
      ),
      Aggregators: v.optional(
        v.intersect([
          OpsAggregatorListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional aggregators that return counts of OpsData based on one or more expressions.',
            ),
          ),
        ]),
      ),
      ResultAttributes: v.optional(
        v.intersect([
          OpsResultAttributeListSchema,
          v.pipe(v.any(), v.description('The OpsData data type to return.')),
        ]),
      ),
    }),
  )
  .output(GetOpsSummaryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
