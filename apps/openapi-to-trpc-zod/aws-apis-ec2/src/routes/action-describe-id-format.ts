import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeIdFormatRouter = t.router({
  getActionDescribeIdFormat: t.procedure
    .input(
      z.object({
        Resource: z.string().exactOptional(),
        Action: z.literal('DescribeIdFormat'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIdFormat: t.procedure
    .input(z.object({ Action: z.literal('DescribeIdFormat'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
