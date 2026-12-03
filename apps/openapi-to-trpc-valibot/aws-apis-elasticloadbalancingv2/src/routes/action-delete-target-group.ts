import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteTargetGroupRouter = t.router({
  getActionDeleteTargetGroup: t.procedure
    .input(
      v.object({
        TargetGroupArn: v.string(),
        Action: v.literal('DeleteTargetGroup'),
        Version: v.literal('2015-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTargetGroup: t.procedure
    .input(v.object({ Action: v.literal('DeleteTargetGroup'), Version: v.literal('2015-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
