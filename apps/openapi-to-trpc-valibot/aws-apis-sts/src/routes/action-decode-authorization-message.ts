import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDecodeAuthorizationMessageRouter = t.router({
  getActionDecodeAuthorizationMessage: t.procedure
    .input(
      v.object({
        EncodedMessage: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10240)),
        Action: v.literal('DecodeAuthorizationMessage'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecodeAuthorizationMessage: t.procedure
    .input(
      v.object({
        Action: v.literal('DecodeAuthorizationMessage'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
