import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AlarmNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableAlarmActionsRouter = t.router({
  getActionDisableAlarmActions: t.procedure
    .input(
      z.object({
        AlarmNames: z.array(AlarmNameSchema).max(100),
        Action: z.literal('DisableAlarmActions'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAlarmActions: t.procedure
    .input(z.object({ Action: z.literal('DisableAlarmActions'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
