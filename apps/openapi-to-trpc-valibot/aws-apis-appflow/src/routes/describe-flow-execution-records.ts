import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFlowExecutionRecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFlowExecutionRecordsRouter = t.router({
  postDescribeFlowExecutionRecords: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        flowName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
          v.description(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        ),
      }),
    )
    .output(DescribeFlowExecutionRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
