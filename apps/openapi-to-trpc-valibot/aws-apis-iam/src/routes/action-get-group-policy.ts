import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetGroupPolicyRouter = t.router({
  getActionGetGroupPolicy: t.procedure
    .input(
      v.object({
        GroupName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        PolicyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Action: v.literal('GetGroupPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetGroupPolicy: t.procedure
    .input(v.object({ Action: v.literal('GetGroupPolicy'), Version: v.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
