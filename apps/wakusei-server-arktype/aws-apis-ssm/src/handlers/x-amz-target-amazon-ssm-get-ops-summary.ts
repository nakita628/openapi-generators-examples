import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SyncName?': type(ResourceDataSyncNameSchema).and(
        type('unknown').describe('Specify the name of a resource data sync to get.'),
      ),
      'Filters?': type(OpsFilterListSchema).and(
        type('unknown').describe('Optional filters used to scope down the returned OpsData. '),
      ),
      'Aggregators?': type(OpsAggregatorListSchema).and(
        type('unknown').describe(
          'Optional aggregators that return counts of OpsData based on one or more expressions.',
        ),
      ),
      'ResultAttributes?': type(OpsResultAttributeListSchema).and(
        type('unknown').describe('The OpsData data type to return.'),
      ),
    }),
  )
  .output(GetOpsSummaryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
