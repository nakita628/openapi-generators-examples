import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ZoneSchema } from '../components'

const t = initTRPC.create()

export const zoneRouter = t.router({
  getZone: t.procedure.output(v.partial(v.object({ zones: v.array(ZoneSchema) }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
