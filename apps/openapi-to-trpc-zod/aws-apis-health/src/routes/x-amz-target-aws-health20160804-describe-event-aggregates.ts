import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeEventAggregatesResponseSchema,
  EventAggregateFieldSchema,
  EventFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventAggregatesRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventAggregates: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filter: z
          .intersection(
            EventFilterSchema,
            z.any().meta({ description: 'Values to narrow the results returned.' }),
          )
          .exactOptional(),
        aggregateField: z.intersection(
          EventAggregateFieldSchema,
          z
            .any()
            .meta({
              description: 'The only currently supported value is <code>eventTypeCategory</code>.',
            }),
        ),
      }),
    )
    .output(DescribeEventAggregatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
