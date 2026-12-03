import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetAccessKeyInfoRouter = t.router({
  getActionGetAccessKeyInfo: t.procedure
    .input(
      v.object({
        AccessKeyId: v.pipe(
          v.string(),
          v.regex(/[\w]*/),
          v.minCodePoints(16),
          v.maxCodePoints(128),
        ),
        Action: v.literal('GetAccessKeyInfo'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccessKeyInfo: t.procedure
    .input(v.object({ Action: v.literal('GetAccessKeyInfo'), Version: v.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
