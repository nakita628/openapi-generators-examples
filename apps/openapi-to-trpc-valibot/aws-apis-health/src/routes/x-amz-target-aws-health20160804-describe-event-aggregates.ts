import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeEventAggregatesResponseSchema,
  EventAggregateFieldSchema,
  EventFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventAggregatesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventAggregates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
