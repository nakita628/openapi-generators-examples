import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeDestinationsResponseSchema, DestinationNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeDestinationsRouter = t.router({
  postXAmzTargetLogs20140328DescribeDestinations: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.string(),
          nextToken: v.string(),
          DestinationNamePrefix: v.intersect([
            DestinationNameSchema,
            v.pipe(
              v.any(),
              v.description(
                "The prefix to match. If you don't specify a value, no prefix filter is applied.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeDestinationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
