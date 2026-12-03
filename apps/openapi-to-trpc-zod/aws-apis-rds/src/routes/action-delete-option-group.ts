import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteOptionGroupRouter = t.router({
  getActionDeleteOptionGroup: t.procedure
    .input(
      z.object({
        OptionGroupName: z.string(),
        Action: z.literal('DeleteOptionGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteOptionGroup: t.procedure
    .input(z.object({ Action: z.literal('DeleteOptionGroup'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
