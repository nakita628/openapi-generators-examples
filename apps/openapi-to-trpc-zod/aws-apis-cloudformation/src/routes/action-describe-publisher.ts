import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribePublisherRouter = t.router({
  getActionDescribePublisher: t.procedure
    .input(
      z.object({
        PublisherId: z
          .string()
          .regex(/[0-9a-zA-Z]{12,40}/)
          .min(1)
          .max(40)
          .exactOptional(),
        Action: z.literal('DescribePublisher'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribePublisher: t.procedure
    .input(z.object({ Action: z.literal('DescribePublisher'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
