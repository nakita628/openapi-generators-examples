import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DateSchema,
  EventDataStoreArnSchema,
  ListQueriesResponseSchema,
  QueryStatusSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListQueries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListQueries',
    description:
      'Returns a list of queries and query statuses for the past seven days. You must specify an ARN value for <code>EventDataStore</code>. Optionally, to shorten the list of results, you can specify a time range, formatted as timestamps, by adding <code>StartTime</code> and <code>EndTime</code> parameters, and a <code>QueryStatus</code> value. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      EventDataStore: v.intersect([
        EventDataStoreArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (or the ID suffix of the ARN) of an event data store on which queries were run.',
          ),
        ),
      ]),
      StartTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use with <code>EndTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
            ),
          ),
        ]),
      ),
      EndTime: v.optional(
        v.intersect([
          DateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use with <code>StartTime</code> to bound a <code>ListQueries</code> request, and limit its results to only those queries run within a specified time period.',
            ),
          ),
        ]),
      ),
      QueryStatus: v.optional(
        v.intersect([
          QueryStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of queries that you want to return in results. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListQueriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
