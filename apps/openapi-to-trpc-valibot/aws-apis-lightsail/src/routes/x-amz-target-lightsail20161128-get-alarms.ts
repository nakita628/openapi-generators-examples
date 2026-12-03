import { initTRPC, TRPCError } from '@trpc/server'
import { GetAlarmsRequestSchema, GetAlarmsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetAlarmsRouter = t.router({
  postXAmzTargetLightsail20161128GetAlarms: t.procedure
    .input(GetAlarmsRequestSchema)
    .output(GetAlarmsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
