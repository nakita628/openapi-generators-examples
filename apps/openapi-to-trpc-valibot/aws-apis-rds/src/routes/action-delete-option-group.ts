import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteOptionGroupRouter = t.router({
  getActionDeleteOptionGroup: t.procedure
    .input(
      v.object({
        OptionGroupName: v.string(),
        Action: v.literal('DeleteOptionGroup'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteOptionGroup: t.procedure
    .input(v.object({ Action: v.literal('DeleteOptionGroup'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
