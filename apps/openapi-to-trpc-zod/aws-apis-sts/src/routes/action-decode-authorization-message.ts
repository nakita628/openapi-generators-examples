import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDecodeAuthorizationMessageRouter = t.router({
  getActionDecodeAuthorizationMessage: t.procedure
    .input(
      z.object({
        EncodedMessage: z.string().min(1).max(10240),
        Action: z.literal('DecodeAuthorizationMessage'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDecodeAuthorizationMessage: t.procedure
    .input(
      z.object({
        Action: z.literal('DecodeAuthorizationMessage'),
        Version: z.literal('2011-06-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
