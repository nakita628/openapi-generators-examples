import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        v.object({
          NextToken: v.optional(v.string()),
          EventDataStore: v.optional(
            v.intersect([
              EventDataStoreArnSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The ARN (or ID suffix of the ARN) of the event data store against which the query was run.EventDataStore is no longer required by GetQueryResultsRequest',
                ),
                v.metadata({ deprecated: true }),
              ),
            ]),
          ),
          QueryId: v.intersect([
            UUIDSchema,
            v.pipe(
              v.any(),
              v.description('The ID of the query for which you want to get results.'),
            ),
          ]),
          MaxQueryResults: v.optional(
            v.intersect([
              MaxQueryResultsSchema,
              v.pipe(
                v.any(),
                v.description('The maximum number of query results to display on a single page.'),
              ),
            ]),
          ),
        }),
      )
      .output(GetQueryResultsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
