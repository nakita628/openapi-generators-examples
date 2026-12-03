import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeEventAggregatesResponseSchema,
  EventAggregateFieldSchema,
  EventFilterSchema,
} from '../components'

export const postXAmzTargetAWSHealth20160804DescribeEventAggregates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates',
    description:
      '<p>Returns the number of events of each event type (issue, scheduled change, and account notification). If no filter is specified, the counts of all events in each category are returned.</p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filter: v.optional(
        v.intersect([
          EventFilterSchema,
          v.pipe(v.any(), v.description('Values to narrow the results returned.')),
        ]),
      ),
      aggregateField: v.intersect([
        EventAggregateFieldSchema,
        v.pipe(
          v.any(),
          v.description('The only currently supported value is <code>eventTypeCategory</code>.'),
        ),
      ]),
    }),
  )
  .output(DescribeEventAggregatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
