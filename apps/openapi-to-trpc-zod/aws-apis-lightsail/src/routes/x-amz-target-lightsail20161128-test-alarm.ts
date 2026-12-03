import { initTRPC, TRPCError } from '@trpc/server'
import { TestAlarmRequestSchema, TestAlarmResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128TestAlarmRouter = t.router({
  postXAmzTargetLightsail20161128TestAlarm: t.procedure
    .input(TestAlarmRequestSchema)
    .output(TestAlarmResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
