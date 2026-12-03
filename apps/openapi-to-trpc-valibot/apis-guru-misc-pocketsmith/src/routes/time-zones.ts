import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TimeZoneSchema } from '../components'

const t = initTRPC.create()

export const timeZonesRouter = t.router({
  getTimeZones: t.procedure.output(v.array(TimeZoneSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
