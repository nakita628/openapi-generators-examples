import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetStackPolicyRouter = t.router({
  getActionGetStackPolicy: t.procedure
    .input(
      v.object({
        StackName: v.string(),
        Action: v.literal('GetStackPolicy'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetStackPolicy: t.procedure
    .input(v.object({ Action: v.literal('GetStackPolicy'), Version: v.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
