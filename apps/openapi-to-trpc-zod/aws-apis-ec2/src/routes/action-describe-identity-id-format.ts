import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeIdentityIdFormatRouter = t.router({
  getActionDescribeIdentityIdFormat: t.procedure
    .input(
      z.object({
        PrincipalArn: z.string(),
        Resource: z.string().exactOptional(),
        Action: z.literal('DescribeIdentityIdFormat'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIdentityIdFormat: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeIdentityIdFormat'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
