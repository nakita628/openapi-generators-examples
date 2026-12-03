import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEventsResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeEventsRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeEvents: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServerName: v.intersect([
          ServerNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the server for which you want to view events.'),
          ),
        ]),
      }),
    )
    .output(DescribeEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
