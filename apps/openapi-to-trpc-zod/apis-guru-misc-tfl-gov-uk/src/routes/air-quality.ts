import { initTRPC, TRPCError } from '@trpc/server'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const AirQualityRouter = t.router({
  getAirQuality: t.procedure.output(SystemObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
