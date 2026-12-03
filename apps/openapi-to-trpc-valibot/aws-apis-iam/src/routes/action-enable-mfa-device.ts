import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableMFADeviceRouter = t.router({
  getActionEnableMFADevice: t.procedure
    .input(
      v.object({
        UserName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        SerialNumber: v.pipe(
          v.string(),
          v.regex(/[\w+=\/:,.@-]+/),
          v.minCodePoints(9),
          v.maxCodePoints(256),
        ),
        AuthenticationCode1: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
        AuthenticationCode2: v.pipe(v.string(), v.regex(/[\d]+/), v.codePoints(6)),
        Action: v.literal('EnableMFADevice'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableMFADevice: t.procedure
    .input(v.object({ Action: v.literal('EnableMFADevice'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
