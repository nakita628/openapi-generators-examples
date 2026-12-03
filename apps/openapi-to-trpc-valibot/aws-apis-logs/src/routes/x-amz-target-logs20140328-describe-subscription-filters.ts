import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeSubscriptionFiltersResponseSchema,
  FilterNameSchema,
  LogGroupNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeSubscriptionFiltersRouter = t.router({
  postXAmzTargetLogs20140328DescribeSubscriptionFilters: t.procedure
    .input(
      v.object({
        limit: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        logGroupName: v.intersect([
          LogGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the log group.')),
        ]),
        filterNamePrefix: v.optional(
          v.intersect([
            FilterNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "The prefix to match. If you don't specify a value, no prefix filter is applied.",
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeSubscriptionFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
