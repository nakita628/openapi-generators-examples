import { initTRPC, TRPCError } from '@trpc/server'
import { PutAlarmRequestSchema, PutAlarmResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128PutAlarmRouter = t.router({
  postXAmzTargetLightsail20161128PutAlarm: t.procedure
    .input(PutAlarmRequestSchema)
    .output(PutAlarmResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
