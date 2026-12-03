import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetMFADeviceRouter = t.router({
  getActionGetMFADevice: t.procedure
    .input(
      v.object({
        SerialNumber: v.pipe(
          v.string(),
          v.regex(/[\w+=\/:,.@-]+/),
          v.minCodePoints(9),
          v.maxCodePoints(256),
        ),
        UserName: v.optional(
          v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        Action: v.literal('GetMFADevice'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMFADevice: t.procedure
    .input(v.object({ Action: v.literal('GetMFADevice'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
