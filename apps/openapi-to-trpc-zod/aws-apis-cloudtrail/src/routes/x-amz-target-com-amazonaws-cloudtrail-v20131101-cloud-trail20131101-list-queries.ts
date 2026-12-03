import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateSchema,
  EventDataStoreArnSchema,
  ListQueriesResponseSchema,
  QueryStatusSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueriesRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueries: t.procedure
      .input(
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          EventDataStore: z.intersection(
            EventDataStoreArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN (or the ID suffix of the ARN) of an event data store on which queries were run.',
              }),
          ),
          StartTime: z
            .intersection(
              DateSchema,
              z
                .any()
                .meta({
                  description:
                    'Use with <code>EndTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
                }),
            )
            .exactOptional(),
          EndTime: z
            .intersection(
              DateSchema,
              z
                .any()
                .meta({
                  description:
                    'Use with <code>StartTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
                }),
            )
            .exactOptional(),
          QueryStatus: z
            .intersection(
              QueryStatusSchema,
              z
                .any()
                .meta({
                  description:
                    'The status of queries that you want to return in results. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(ListQueriesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
