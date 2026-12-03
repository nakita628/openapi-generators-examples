import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBProxyRouter = t.router({
  getActionDeleteDBProxy: t.procedure
    .input(
      z.object({
        DBProxyName: z.string(),
        Action: z.literal('DeleteDBProxy'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBProxy: t.procedure
    .input(z.object({ Action: z.literal('DeleteDBProxy'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
