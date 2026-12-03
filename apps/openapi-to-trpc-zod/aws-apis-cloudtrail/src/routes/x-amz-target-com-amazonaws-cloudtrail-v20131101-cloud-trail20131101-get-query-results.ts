import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventDataStoreArnSchema,
  GetQueryResultsResponseSchema,
  MaxQueryResultsSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResultsRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101GetQueryResults: t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
