import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ZoneSchema } from '../components'

const t = initTRPC.create()

export const zoneRouter = t.router({
  getZone: t.procedure
    .output(z.object({ zones: z.array(ZoneSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
