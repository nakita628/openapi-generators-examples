import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeDestinationsResponseSchema, DestinationNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DescribeDestinationsRouter = t.router({
  postXAmzTargetLogs20140328DescribeDestinations: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        DestinationNamePrefix: z
          .intersection(
            DestinationNameSchema,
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
    .output(DescribeDestinationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
