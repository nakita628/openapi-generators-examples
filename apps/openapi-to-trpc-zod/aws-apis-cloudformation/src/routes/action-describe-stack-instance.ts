import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeStackInstanceRouter = t.router({
  getActionDescribeStackInstance: t.procedure
    .input(
      z.object({
        StackSetName: z.string(),
        StackInstanceAccount: z.string().regex(/^[0-9]{12}$/),
        StackInstanceRegion: z.string().regex(/^[a-zA-Z0-9-]{1,128}$/),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Action: z.literal('DescribeStackInstance'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackInstance: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeStackInstance'), Version: z.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
