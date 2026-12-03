import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTargetHealthRouter = t.router({
  getActionDescribeTargetHealth: t.procedure
    .input(
      z.object({
        TargetGroupArn: z.string(),
        Targets: z.array(TargetDescriptionSchema).exactOptional(),
        Action: z.literal('DescribeTargetHealth'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTargetHealth: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeTargetHealth'), Version: z.literal('2015-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
