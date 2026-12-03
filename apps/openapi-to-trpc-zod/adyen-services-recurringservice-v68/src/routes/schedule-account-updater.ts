import { initTRPC, TRPCError } from '@trpc/server'
import {
  ScheduleAccountUpdaterRequestSchema,
  ScheduleAccountUpdaterResultSchema,
} from '../components'

const t = initTRPC.create()

export const scheduleAccountUpdaterRouter = t.router({
  postScheduleAccountUpdater: t.procedure
    .input(ScheduleAccountUpdaterRequestSchema)
    .output(ScheduleAccountUpdaterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
