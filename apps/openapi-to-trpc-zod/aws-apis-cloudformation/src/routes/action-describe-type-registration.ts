import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeTypeRegistrationRouter = t.router({
  getActionDescribeTypeRegistration: t.procedure
    .input(
      z.object({
        RegistrationToken: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128),
        Action: z.literal('DescribeTypeRegistration'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTypeRegistration: t.procedure
    .input(
      z.object({ Action: z.literal('DescribeTypeRegistration'), Version: z.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
