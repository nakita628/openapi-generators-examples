import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventDataStoreArnSchema,
  GetQueryResultsResponseSchema,
  MaxQueryResultsSchema,
  UUIDSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResults = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetQueryResults',
    description:
      'Gets event data results of a query. You must specify the <code>QueryID</code> value returned by the <code>StartQuery</code> operation, and an ARN for <code>EventDataStore</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      EventDataStore: z
        .intersection(
          EventDataStoreArnSchema,
          z
            .any()
            .meta({
              description:
                'The ARN (or ID suffix of the ARN) of the event data store against which the query was run.EventDataStore is no longer required by GetQueryResultsRequest',
              deprecated: true,
            }),
        )
        .exactOptional(),
      QueryId: z.intersection(
        UUIDSchema,
        z.any().meta({ description: 'The ID of the query for which you want to get results.' }),
      ),
      MaxQueryResults: z
        .intersection(
          MaxQueryResultsSchema,
          z
            .any()
            .meta({
              description: 'The maximum number of query results to display on a single page.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetQueryResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
