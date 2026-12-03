import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateRoleRouter = t.router({
  getActionUpdateRole: t.procedure
    .input(
      v.object({
        RoleName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        Description: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/),
            v.maxCodePoints(1000),
          ),
        ),
        MaxSessionDuration: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(3600), v.maxValue(43200)),
        ),
        Action: v.literal('UpdateRole'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateRole: t.procedure
    .input(v.object({ Action: v.literal('UpdateRole'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
