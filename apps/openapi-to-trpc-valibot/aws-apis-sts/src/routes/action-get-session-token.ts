import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetSessionTokenRouter = t.router({
  getActionGetSessionToken: t.procedure
    .input(
      v.object({
        DurationSeconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(129600)),
        ),
        SerialNumber: v.optional(
          v.pipe(v.string(), v.regex(/[\w+=\/:,.@-]*/), v.minCodePoints(9), v.maxCodePoints(256)),
        ),
        TokenCode: v.optional(v.pipe(v.string(), v.regex(/[\d]*/), v.codePoints(6))),
        Action: v.literal('GetSessionToken'),
        Version: v.literal('2011-06-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetSessionToken: t.procedure
    .input(v.object({ Action: v.literal('GetSessionToken'), Version: v.literal('2011-06-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
