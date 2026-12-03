import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeFlowResponseSchema } from '../components'

const t = initTRPC.create()

export const describeFlowRouter = t.router({
  postDescribeFlow: t.procedure
    .input(
      z.object({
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
    .output(DescribeFlowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
