import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTargetGroupRouter = t.router({
  getActionDeleteTargetGroup: t.procedure
    .input(
      z.object({
        TargetGroupArn: z.string(),
        Action: z.literal('DeleteTargetGroup'),
        Version: z.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTargetGroup: t.procedure
    .input(z.object({ Action: z.literal('DeleteTargetGroup'), Version: z.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
