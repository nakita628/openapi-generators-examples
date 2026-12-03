import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFlowExecutionRecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFlowExecutionRecordsRouter = t.router({
  postDescribeFlowExecutionRecords: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        flowName: z
          .string()
          .regex(/[a-zA-Z0-9][\w!@#.-]+/)
          .max(256)
          .meta({
            description:
              ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          }),
      }),
    )
    .output(DescribeFlowExecutionRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
