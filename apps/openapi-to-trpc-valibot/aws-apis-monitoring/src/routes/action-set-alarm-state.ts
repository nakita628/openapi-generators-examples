import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetAlarmStateRouter = t.router({
  getActionSetAlarmState: t.procedure
    .input(
      v.object({
        AlarmName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        StateValue: v.picklist(['OK', 'ALARM', 'INSUFFICIENT_DATA']),
        StateReason: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1023)),
        StateReasonData: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000))),
        Action: v.literal('SetAlarmState'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetAlarmState: t.procedure
    .input(v.object({ Action: v.literal('SetAlarmState'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
