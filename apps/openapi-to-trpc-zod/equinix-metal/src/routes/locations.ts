import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetroListSchema, MetroSchema } from '../components'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocationsMetros: t.procedure.output(MetroListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLocationsMetrosId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(MetroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
