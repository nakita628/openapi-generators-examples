import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionPutRolePolicyRouter = t.router({
  getActionPutRolePolicy: t.procedure
    .input(
      v.object({
        RoleName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        PolicyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        PolicyDocument: v.pipe(
          v.string(),
          v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(131072),
        ),
        Action: v.literal('PutRolePolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutRolePolicy: t.procedure
    .input(v.object({ Action: v.literal('PutRolePolicy'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
