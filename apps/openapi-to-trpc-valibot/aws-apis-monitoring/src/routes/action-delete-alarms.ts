import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AlarmNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteAlarmsRouter = t.router({
  getActionDeleteAlarms: t.procedure
    .input(
      v.object({
        AlarmNames: v.pipe(v.array(AlarmNameSchema), v.maxLength(100)),
        Action: v.literal('DeleteAlarms'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteAlarms: t.procedure
    .input(v.object({ Action: v.literal('DeleteAlarms'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
