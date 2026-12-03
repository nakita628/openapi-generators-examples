import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateLoginProfileRouter = t.router({
  getActionUpdateLoginProfile: t.procedure
    .input(
      v.object({
        UserName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        Password: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        PasswordResetRequired: v.optional(v.boolean()),
        Action: v.literal('UpdateLoginProfile'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateLoginProfile: t.procedure
    .input(v.object({ Action: v.literal('UpdateLoginProfile'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
