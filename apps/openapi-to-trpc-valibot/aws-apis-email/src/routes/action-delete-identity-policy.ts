import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteIdentityPolicyRouter = t.router({
  getActionDeleteIdentityPolicy: t.procedure
    .input(
      v.object({
        Identity: v.string(),
        PolicyName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Action: v.literal('DeleteIdentityPolicy'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIdentityPolicy: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteIdentityPolicy'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
