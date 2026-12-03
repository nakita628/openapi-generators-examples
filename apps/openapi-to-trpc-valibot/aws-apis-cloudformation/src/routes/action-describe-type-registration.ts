import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeTypeRegistrationRouter = t.router({
  getActionDescribeTypeRegistration: t.procedure
    .input(
      v.object({
        RegistrationToken: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Action: v.literal('DescribeTypeRegistration'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTypeRegistration: t.procedure
    .input(
      v.object({ Action: v.literal('DescribeTypeRegistration'), Version: v.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
