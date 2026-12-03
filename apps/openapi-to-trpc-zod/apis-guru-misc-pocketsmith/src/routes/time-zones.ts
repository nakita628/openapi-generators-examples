import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TimeZoneSchema } from '../components'

const t = initTRPC.create()

export const timeZonesRouter = t.router({
  getTimeZones: t.procedure.output(z.array(TimeZoneSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
