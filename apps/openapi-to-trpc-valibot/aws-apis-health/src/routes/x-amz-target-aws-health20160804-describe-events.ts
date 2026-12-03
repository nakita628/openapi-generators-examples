import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEventsResponseSchema, EventFilterSchema, LocaleSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventsRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEvents: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filter: v.intersect([
            EventFilterSchema,
            v.pipe(v.any(), v.description('Values to narrow the results returned.')),
          ]),
          locale: v.intersect([
            LocaleSchema,
            v.pipe(
              v.any(),
              v.description(
                'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
