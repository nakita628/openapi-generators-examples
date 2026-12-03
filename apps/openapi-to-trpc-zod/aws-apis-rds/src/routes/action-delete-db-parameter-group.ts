import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDBParameterGroupRouter = t.router({
  getActionDeleteDBParameterGroup: t.procedure
    .input(
      z.object({
        DBParameterGroupName: z.string(),
        Action: z.literal('DeleteDBParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBParameterGroup: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteDBParameterGroup'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
