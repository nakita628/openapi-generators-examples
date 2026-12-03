import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeFlowResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFlowRouter = t.router({
  postDescribeFlow: t.procedure
    .input(
      v.object({
        flowName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
          v.description(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        ),
      }),
    )
    .output(DescribeFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
