import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeSubscriptionFiltersResponseSchema,
  FilterNameSchema,
  LogGroupNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeSubscriptionFiltersRouter = t.router({
  postXAmzTargetLogs20140328DescribeSubscriptionFilters: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        logGroupName: z.intersection(
          LogGroupNameSchema,
          z.any().meta({ description: 'The name of the log group.' }),
        ),
        filterNamePrefix: z
          .intersection(
            FilterNameSchema,
            z
              .any()
              .meta({
                description:
                  "The prefix to match. If you don't specify a value, no prefix filter is applied.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeSubscriptionFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
