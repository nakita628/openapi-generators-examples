import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEventsResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeEventsRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeEvents: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerName: z.intersection(
          ServerNameSchema,
          z
            .any()
            .meta({ description: 'The name of the server for which you want to view events.' }),
        ),
      }),
    )
    .output(DescribeEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
