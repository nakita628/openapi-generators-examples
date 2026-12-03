import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AlarmNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableAlarmActionsRouter = t.router({
  getActionDisableAlarmActions: t.procedure
    .input(
      v.object({
        AlarmNames: v.pipe(v.array(AlarmNameSchema), v.maxLength(100)),
        Action: v.literal('DisableAlarmActions'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableAlarmActions: t.procedure
    .input(v.object({ Action: v.literal('DisableAlarmActions'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
