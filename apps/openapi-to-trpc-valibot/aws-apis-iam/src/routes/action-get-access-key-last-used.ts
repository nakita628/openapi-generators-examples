import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetAccessKeyLastUsedRouter = t.router({
  getActionGetAccessKeyLastUsed: t.procedure
    .input(
      v.object({
        AccessKeyId: v.pipe(
          v.string(),
          v.regex(/[\w]+/),
          v.minCodePoints(16),
          v.maxCodePoints(128),
        ),
        Action: v.literal('GetAccessKeyLastUsed'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccessKeyLastUsed: t.procedure
    .input(
      v.object({ Action: v.literal('GetAccessKeyLastUsed'), Version: v.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
