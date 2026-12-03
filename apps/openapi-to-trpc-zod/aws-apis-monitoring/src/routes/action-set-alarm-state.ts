import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionSetAlarmStateRouter = t.router({
  getActionSetAlarmState: t.procedure
    .input(
      z.object({
        AlarmName: z.string().min(1).max(255),
        StateValue: z.enum(['OK', 'ALARM', 'INSUFFICIENT_DATA']),
        StateReason: z.string().min(0).max(1023),
        StateReasonData: z.string().min(0).max(4000).exactOptional(),
        Action: z.literal('SetAlarmState'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetAlarmState: t.procedure
    .input(z.object({ Action: z.literal('SetAlarmState'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
